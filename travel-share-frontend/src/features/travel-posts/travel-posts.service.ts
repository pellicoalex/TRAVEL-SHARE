import { getCsrfCookie, http } from "@/lib/http"
import type {
  TravelPost,
  TravelPostDetail,
  TravelPostsListResponse,
} from "./travel-posts.type"
import type { User } from "../users/users.type"

function getXsrfToken() {
  const match = document.cookie.match(/XSRF-TOKEN=([^;]+)/)
  return match ? decodeURIComponent(match[1]) : null
}

export class TravelPostsService {
  static async list(params?: {
    page?: number
    search?: string
    sort?: string
    country?: string
  }) {
    const { data } = await http.get<TravelPostsListResponse>("/travel-posts", {
      params: {
        page: params?.page ?? 1,
        search: params?.search ?? "",
        sort: params?.sort ?? "",
        country: params?.country ?? "",
      },
    })

    return data
  }

  static async show(id: number | string) {
    const { data } = await http.get<
      TravelPostDetail | { data: TravelPostDetail }
    >(`/travel-posts/${id}`)

    return "data" in data ? data.data : data
  }

  static async create(payload: FormData) {
    await getCsrfCookie()
    const token = getXsrfToken()

    const { data } = await http.post<{
      message: string
      post: TravelPost<{ user: User }>
    }>("/travel-posts", payload, {
      headers: {
        "Content-Type": "multipart/form-data",
        "X-XSRF-TOKEN": token ?? "",
      },
    })

    return data
  }

  static async update(id: number | string, payload: FormData) {
    await getCsrfCookie()
    const token = getXsrfToken()

    payload.append("_method", "PUT")

    const { data } = await http.post<{
      message: string
      post: TravelPost<{ user: User }>
    }>(`/travel-posts/${id}`, payload, {
      headers: {
        "Content-Type": "multipart/form-data",
        "X-XSRF-TOKEN": token ?? "",
      },
    })

    return data
  }

  static async delete(id: number | string) {
    await getCsrfCookie()
    const token = getXsrfToken()

    const { data } = await http.delete<{ message: string }>(
      `/travel-posts/${id}`,
      {
        headers: {
          "X-XSRF-TOKEN": token ?? "",
        },
      }
    )

    return data
  }

  static async myPosts(page = 1) {
    const { data } = await http.get<TravelPostsListResponse>(
      "/my-travel-posts",
      {
        params: { page },
      }
    )

    return data
  }
}
