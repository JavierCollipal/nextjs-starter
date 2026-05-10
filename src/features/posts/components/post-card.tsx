import { type Post } from '../types'
import { cn } from '@/lib/utils'

interface PostCardProps {
  post: Post
  className?: string
}

export function PostCard({ post, className }: PostCardProps) {
  return (
    <article
      className={cn(
        'rounded-lg border border-foreground/10 bg-background p-4',
        'hover:border-foreground/20 transition-colors',
        className,
      )}
    >
      <p className="mb-1 text-xs text-foreground/40">#{post.id}</p>
      <h3 className="mb-2 font-semibold capitalize leading-snug">{post.title}</h3>
      <p className="text-sm leading-relaxed text-foreground/60">{post.body}</p>
    </article>
  )
}
