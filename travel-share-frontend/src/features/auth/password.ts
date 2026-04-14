import { authHttp, getCsrfCookie } from "@/lib/http"

const getXsrfTokenFromCookie = () => {
  const match = document.cookie.match(/XSRF-TOKEN=([^;]+)/)
  return match ? decodeURIComponent(match[1]) : null
}

export const forgotPassword = async (payload: { email: string }) => {
  await getCsrfCookie()

  const token = getXsrfTokenFromCookie()

  const { data } = await authHttp.post("/forgot-password", payload, {
    headers: {
      "X-XSRF-TOKEN": token || "",
    },
  })

  return data
}

export const resetPassword = async (payload: any) => {
  await getCsrfCookie()

  const token = getXsrfTokenFromCookie()

  const { data } = await authHttp.post("/reset-password", payload, {
    headers: {
      "X-XSRF-TOKEN": token || "",
    },
  })

  return data
}
