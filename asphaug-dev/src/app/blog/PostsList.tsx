import Link from 'next/link'
import type { BlogPostMeta } from '../lib/getPosts'
import { formatDate } from '../lib/formatDate'

export default function PostsList({ posts }: { posts: BlogPostMeta[] }) {
  if (posts.length === 0) return <p className="text-muted">No posts yet</p>

  return (
    <ul>
      {posts.map((post) => (
        <li
          key={post.slug}
          className="grid gap-x-8 gap-y-1 border-b border-rule py-6 first:pt-0 last:border-0 sm:grid-cols-9"
        >
          <time
            dateTime={post.date}
            className="font-mono text-sm text-muted sm:col-span-2 sm:pt-1"
          >
            {formatDate(post.date)}
          </time>
          <div className="sm:col-span-7">
            <h3 className="text-lg font-semibold">
              <Link
                href={`/blog/${post.slug}`}
                className="underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                {post.title}
              </Link>
            </h3>
            <p className="mt-2 max-w-2xl leading-relaxed text-muted">{post.summary}</p>
            {post.tags && post.tags.length > 0 && (
              <p className="mt-2 text-sm text-muted">{post.tags.join(', ')}</p>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}
