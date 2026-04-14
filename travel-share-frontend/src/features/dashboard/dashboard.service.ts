import { http } from "@/lib/http"
import type { DashboardResponse } from "./dashboard.type"

export class DashboardService {
  static async get() {
    const { data } = await http.get<DashboardResponse>("/dashboard")
    return data
  }
}
