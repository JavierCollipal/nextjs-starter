import { render, screen } from '@testing-library/react'
import { PostCard } from './post-card'
import type { Post } from '../types'

const mockPost: Post = {
  id: 1,
  userId: 1,
  title: 'hello world',
  body: 'this is the post body content',
}

describe('PostCard', () => {
  it('renders title and body', () => {
    render(<PostCard post={mockPost} />)
    expect(screen.getByRole('heading', { name: /hello world/i })).toBeInTheDocument()
    expect(screen.getByText(mockPost.body)).toBeInTheDocument()
  })

  it('renders post id', () => {
    render(<PostCard post={mockPost} />)
    expect(screen.getByText('#1')).toBeInTheDocument()
  })
})
