import type { TravelPost } from "../travel-posts/travel-posts.type"
import type { User } from "../users/users.type"

export type DashboardResponse = {
  stats: {
    total_users: number
    total_posts: number
    total_comments: number
    total_likes: number
  }
  top_posts: TravelPost[]
  top_users: Array<User & { received_likes_count?: number }>
}
