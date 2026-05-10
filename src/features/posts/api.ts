import { PostSchema, type Post, type CreatePostInput } from './types'
import { z } from 'zod'

const BASE = 'https://jsonplaceholder.typicode.com'

export async function fetchPosts(): Promise<Post[]> {
  const res = await fetch(`${BASE}/posts?_limit=10`)
  if (!res.ok) throw new Error(`Failed to fetch posts: ${res.status}`)
  return z.array(PostSchema).parse(await res.json())
}

export async function fetchPost(id: number): Promise<Post> {
  const res = await fetch(`${BASE}/posts/${id}`)
  if (!res.ok) throw new Error(`Post ${id} not found`)
  return PostSchema.parse(await res.json())
}

export async function createPost(input: CreatePostInput): Promise<Post> {
  const res = await fetch(`${BASE}/posts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...input, userId: 1 }),
  })
  if (!res.ok) throw new Error('Failed to create post')
  return PostSchema.parse(await res.json())
}
