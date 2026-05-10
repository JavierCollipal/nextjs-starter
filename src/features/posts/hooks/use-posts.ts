'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { fetchPosts, fetchPost, createPost } from '../api'
import { type CreatePostInput } from '../types'

export const postKeys = {
  all: ['posts'] as const,
  detail: (id: number) => ['posts', id] as const,
}

export function usePosts() {
  return useQuery({ queryKey: postKeys.all, queryFn: fetchPosts })
}

export function usePost(id: number) {
  return useQuery({ queryKey: postKeys.detail(id), queryFn: () => fetchPost(id) })
}

export function useCreatePost() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: CreatePostInput) => createPost(input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: postKeys.all }),
  })
}
