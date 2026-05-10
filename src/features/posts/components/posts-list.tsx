'use client'

import { usePosts } from '../hooks/use-posts'
import { PostCard } from './post-card'

export function PostsList() {
  const { data: posts, isPending, isError } = usePosts()

  if (isPending) {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-32 animate-pulse rounded-lg border border-foreground/10 bg-foreground/5"
          />
        ))}
      </div>
    )
  }

  if (isError) {
    return (
      <p className="text-sm text-red-600">Failed to load posts. Please try again.</p>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  )
}
