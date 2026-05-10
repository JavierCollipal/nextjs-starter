'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CreatePostSchema, type CreatePostInput } from '../types'
import { useCreatePost } from '../hooks/use-posts'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function CreatePostForm() {
  const { mutate, isPending, isSuccess } = useCreatePost()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreatePostInput>({ resolver: zodResolver(CreatePostSchema) })

  const onSubmit = (data: CreatePostInput) => {
    mutate(data, { onSuccess: () => reset() })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
      <Input
        placeholder="Post title"
        error={errors.title?.message}
        {...register('title')}
      />
      <textarea
        placeholder="Post body..."
        rows={3}
        className="w-full rounded-md border border-foreground/20 bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-foreground/30"
        {...register('body')}
      />
      {errors.body && <span className="text-xs text-red-600">{errors.body.message}</span>}
      <div className="flex items-center gap-3">
        <Button type="submit" disabled={isPending}>
          {isPending ? 'Creating...' : 'Create post'}
        </Button>
        {isSuccess && <span className="text-sm text-green-600">Post created!</span>}
      </div>
    </form>
  )
}
