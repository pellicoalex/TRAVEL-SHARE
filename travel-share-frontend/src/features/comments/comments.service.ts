import { http, getCsrfCookie } from "@/lib/http"
import type { Comment } from "./comments.type"
import type { User } from "../users/users.type"

function getXsrfToken() {
  const match = document.cookie.match(/XSRF-TOKEN=([^;]+)/)
  return match ? decodeURIComponent(match[1]) : null
}

export class CommentsService {
  static async create(payload: { travel_post_id: number; comment: string }) {
    await getCsrfCookie()

    const token = getXsrfToken()

    const { data } = await http.post<{
      message: string
      comment: Comment<{ user: User }>
    }>("/comments", payload, {
      headers: {
        "X-XSRF-TOKEN": token ?? "",
      },
    })

    return data
  }

  static async delete(id: number) {
    await getCsrfCookie()

    const token = getXsrfToken()

    const { data } = await http.delete<{ message: string }>(`/comments/${id}`, {
      headers: {
        "X-XSRF-TOKEN": token ?? "",
      },
    })

    return data
  }
}
