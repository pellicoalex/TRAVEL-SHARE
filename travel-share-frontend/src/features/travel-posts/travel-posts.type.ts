import type { Comment } from "../comments/comments.type"
import type { User } from "../users/users.type"

export type TravelPost<T = {}> = {
  id: number
  title: string
  location: string
  country: string
  description: string
  image_url: string | null
  created_at: string
  updated_at: string
  comments_count?: number
  likes_count?: number
  liked_by_auth_user?: boolean
} & T

export type TravelPostsListResponse = {
  data: TravelPost<{ user: User }>[]
  meta: {
    current_page: number
    last_page: number
    per_page: number
    total: number
  }
}

export type TravelPostDetail = TravelPost<{
  user: User
  comments: Comment<{ user: User }>[]
}>
