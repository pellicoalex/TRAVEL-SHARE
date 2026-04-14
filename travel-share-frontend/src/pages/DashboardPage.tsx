import { useEffect, useState } from "react"
import { DashboardService } from "@/features/dashboard/dashboard.service"
import type { DashboardResponse } from "@/features/dashboard/dashboard.type"
import Loader from "@/components/ui/Loader"
import { FileText, Heart, MessageCircleMore, Users } from "lucide-react"

const DashboardPage = () => {
  const [data, setData] = useState<DashboardResponse | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        const response = await DashboardService.get()
        setData(response)
      } finally {
        setLoading(false)
      }
    }

    void load()
  }, [])

  if (loading) return <Loader />

  if (!data) {
    return (
      <p className="text-sm font-medium text-[#5A342B] dark:text-[#D6BFAF]">
        Nessun dato disponibile.
      </p>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[#3B1F1A] dark:text-[#F7C40F]">
          Dashboard statistiche
        </h1>
        <p className="mt-1 text-sm text-[#5A342B] dark:text-[#D6BFAF]">
          Panoramica generale di utenti, post, commenti e like.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-[#F59E0B]/20 bg-white p-6 shadow-sm transition dark:border-[#F4511E]/20 dark:bg-[#1F1410]">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#F4511E]/10 p-2 dark:bg-[#F4511E]/20">
              <Users className="text-[#F4511E] dark:text-[#F7C40F]" size={20} />
            </div>
            <p className="text-sm font-medium text-[#5A342B] dark:text-[#D6BFAF]">
              Utenti
            </p>
          </div>
          <p className="mt-3 text-3xl font-bold text-[#3B1F1A] dark:text-white">
            {data.stats.total_users}
          </p>
        </div>

        <div className="rounded-2xl border border-[#F59E0B]/20 bg-white p-6 shadow-sm transition dark:border-[#F4511E]/20 dark:bg-[#1F1410]">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#F97316]/10 p-2 dark:bg-[#F97316]/20">
              <FileText
                className="text-[#F97316] dark:text-[#F7C40F]"
                size={20}
              />
            </div>
            <p className="text-sm font-medium text-[#5A342B] dark:text-[#D6BFAF]">
              Post
            </p>
          </div>
          <p className="mt-3 text-3xl font-bold text-[#3B1F1A] dark:text-white">
            {data.stats.total_posts}
          </p>
        </div>

        <div className="rounded-2xl border border-[#F59E0B]/20 bg-white p-6 shadow-sm transition dark:border-[#F4511E]/20 dark:bg-[#1F1410]">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#F59E0B]/10 p-2 dark:bg-[#F59E0B]/20">
              <MessageCircleMore
                className="text-[#F59E0B] dark:text-[#F7C40F]"
                size={20}
              />
            </div>
            <p className="text-sm font-medium text-[#5A342B] dark:text-[#D6BFAF]">
              Commenti
            </p>
          </div>
          <p className="mt-3 text-3xl font-bold text-[#3B1F1A] dark:text-white">
            {data.stats.total_comments}
          </p>
        </div>

        <div className="rounded-2xl border border-[#F59E0B]/20 bg-white p-6 shadow-sm transition dark:border-[#F4511E]/20 dark:bg-[#1F1410]">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#F7C40F]/15 p-2 dark:bg-[#F7C40F]/15">
              <Heart className="text-[#F4511E] dark:text-[#F7C40F]" size={20} />
            </div>
            <p className="text-sm font-medium text-[#5A342B] dark:text-[#D6BFAF]">
              Like
            </p>
          </div>
          <p className="mt-3 text-3xl font-bold text-[#3B1F1A] dark:text-white">
            {data.stats.total_likes}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-[#F59E0B]/20 bg-white p-6 shadow-sm transition dark:border-[#F4511E]/20 dark:bg-[#1F1410]">
          <h2 className="mb-4 text-xl font-bold text-[#3B1F1A] dark:text-[#F7C40F]">
            Post più popolari
          </h2>

          <div className="space-y-4">
            {data.top_posts.map((post) => (
              <div
                key={post.id}
                className="rounded-xl border border-[#F59E0B]/15 bg-[#FFF7ED]/40 p-4 transition dark:border-[#F4511E]/15 dark:bg-[#2A1B15]"
              >
                <p className="font-semibold text-[#3B1F1A] dark:text-white">
                  {post.title}
                </p>

                <p className="text-sm text-[#5A342B] dark:text-[#D6BFAF]">
                  {post.location}, {post.country}
                </p>

                <p className="mt-2 text-sm text-[#5A342B] dark:text-[#C9B3A5]">
                  Like: {post.likes_count ?? 0} · Commenti:{" "}
                  {post.comments_count ?? 0}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-[#F59E0B]/20 bg-white p-6 shadow-sm transition dark:border-[#F4511E]/20 dark:bg-[#1F1410]">
          <h2 className="mb-4 text-xl font-bold text-[#3B1F1A] dark:text-[#F7C40F]">
            Utenti più attivi
          </h2>

          <div className="space-y-4">
            {data.top_users.map((user) => (
              <div
                key={user.id}
                className="rounded-xl border border-[#F59E0B]/15 bg-[#FFF7ED]/40 p-4 transition dark:border-[#F4511E]/15 dark:bg-[#2A1B15]"
              >
                <p className="font-semibold text-[#3B1F1A] dark:text-white">
                  {user.first_name} {user.last_name}
                </p>

                <p className="text-sm text-[#5A342B] dark:text-[#D6BFAF]">
                  Post: {user.travel_posts_count ?? 0} · Commenti:{" "}
                  {user.comments_count ?? 0}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default DashboardPage
