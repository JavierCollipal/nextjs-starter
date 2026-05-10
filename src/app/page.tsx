import { Suspense } from 'react'
import { PostsList } from '@/features/posts/components/posts-list'
import { CreatePostForm } from '@/features/posts/components/create-post-form'

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12">
      <h1 className="mb-2 text-2xl font-bold">Posts</h1>
      <p className="mb-8 text-sm text-foreground/50">
        Next.js 16 · React 19 · TypeScript · Tailwind v4 · React Query · Zod
      </p>

      <section className="mb-10">
        <h2 className="mb-4 text-lg font-semibold">Create a post</h2>
        <CreatePostForm />
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold">All posts</h2>
        <Suspense fallback={<p className="text-sm text-foreground/50">Loading...</p>}>
          <PostsList />
        </Suspense>
      </section>
    </main>
  )
}
