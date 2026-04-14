import { getCsrfCookie, http } from "@/lib/http"
import type { ToggleLikePayload, ToggleLikeResponse } from "./likes.type"

function getXsrfToken() {
  const match = document.cookie.match(/XSRF-TOKEN=([^;]+)/)
  return match ? decodeURIComponent(match[1]) : null
}

export class LikesService {
  static async toggle(payload: ToggleLikePayload) {
    await getCsrfCookie()

    const token = getXsrfToken()

    const { data } = await http.post<ToggleLikeResponse>(
      "/likes/toggle",
      payload,
      {
        headers: {
          "X-XSRF-TOKEN": token ?? "",
        },
      }
    )

    return data
  }
}
