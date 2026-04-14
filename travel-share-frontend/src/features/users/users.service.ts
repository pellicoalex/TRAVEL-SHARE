import { http } from "@/lib/http"
import type { User } from "./users.type"
import type { TravelPost } from "../travel-posts/travel-posts.type"

export type UserProfileResponse = {
  user: User
  posts: TravelPost<{ user: User }>[]
  meta: {
    current_page: number
    last_page: number
    per_page: number
    total: number
  }
}

export class UsersService {
  static async show(id: number | string) {
    const { data } = await http.get<UserProfileResponse>(`/users/${id}`)
    return data
  }
}
