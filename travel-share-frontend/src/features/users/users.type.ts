export type User<T = {}> = {
  id: number
  first_name: string
  last_name: string
  email?: string
  travel_posts_count?: number
  comments_count?: number
  created_at?: string
} & T
