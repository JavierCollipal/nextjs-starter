import { z } from 'zod'

export const PostSchema = z.object({
  id: z.number(),
  userId: z.number(),
  title: z.string(),
  body: z.string(),
})

export const CreatePostSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  body: z.string().min(10, 'Body must be at least 10 characters'),
})

export type Post = z.infer<typeof PostSchema>
export type CreatePostInput = z.infer<typeof CreatePostSchema>
