import { authHttp, getCsrfCookie } from "@/lib/http"
import type {
  AuthResponse,
  AuthUserResponse,
  LoginPayload,
  RegisterPayload,
} from "./auth.type"

function getXsrfToken() {
  const match = document.cookie.match(/XSRF-TOKEN=([^;]+)/)
  return match ? decodeURIComponent(match[1]) : null
}

export class AuthService {
  static async login(payload: LoginPayload) {
    await getCsrfCookie()

    const token = getXsrfToken()

    const { data } = await authHttp.post<AuthResponse>("/login", payload, {
      headers: {
        "X-XSRF-TOKEN": token ?? "",
      },
    })

    return data
  }

  static async register(payload: RegisterPayload) {
    await getCsrfCookie()

    const token = getXsrfToken()

    const { data } = await authHttp.post<AuthResponse>("/register", payload, {
      headers: {
        "X-XSRF-TOKEN": token ?? "",
      },
    })

    return data
  }

  static async me() {
    const { data } = await authHttp.get<AuthUserResponse>("/user")
    return data
  }

  static async logout() {
    await getCsrfCookie()

    const token = getXsrfToken()

    const { data } = await authHttp.post<{ message: string }>(
      "/logout",
      {},
      {
        headers: {
          "X-XSRF-TOKEN": token ?? "",
        },
      }
    )

    return data
  }
}
