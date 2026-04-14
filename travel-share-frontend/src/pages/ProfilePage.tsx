import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { UsersService } from "@/features/users/users.service"
import type { User } from "@/features/users/users.type"
import type { TravelPost } from "@/features/travel-posts/travel-posts.type"
import Loader from "@/components/ui/Loader"
import TravelPostCard from "@/components/ui/TravelPostCard"
import { FileText, MessageCircleMore, UserRound } from "lucide-react"

const ProfilePage = () => {
  const { id } = useParams()
  const [user, setUser] = useState<User | null>(null)
  const [posts, setPosts] = useState<TravelPost[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      if (!id) return

      try {
        setLoading(true)
        const response = await UsersService.show(id)
        setUser(response.user)
        setPosts(response.posts)
      } finally {
        setLoading(false)
      }
    }

    void load()
  }, [id])

  if (loading) return <Loader />

  if (!user) {
    return (
      <p className="text-sm font-medium text-[#5A342B] dark:text-[#D6BFAF]">
        Utente non trovato.
      </p>
    )
  }

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-[#F59E0B]/20 bg-white p-8 shadow-md transition dark:border-[#F4511E]/20 dark:bg-[#1F1410] dark:shadow-none">
        <div className="flex items-center gap-4">
          <div className="rounded-2xl bg-[#F4511E]/10 p-4 text-[#F4511E] dark:bg-[#F4511E]/20 dark:text-[#F7C40F]">
            <UserRound size={28} />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-[#3B1F1A] dark:text-[#F7C40F]">
              {user.first_name} {user.last_name}
            </h1>

            {user.email && (
              <p className="mt-1 text-sm text-[#5A342B] dark:text-[#D6BFAF]">
                {user.email}
              </p>
            )}
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#F59E0B]/15 bg-[#FFF7ED]/50 p-4 transition dark:border-[#F4511E]/15 dark:bg-[#2A1B15]">
            <div className="flex items-center gap-2 text-[#F4511E] dark:text-[#F7C40F]">
              <FileText size={18} />
              <span className="text-sm font-medium text-[#5A342B] dark:text-[#D6BFAF]">
                Post
              </span>
            </div>
            <p className="mt-2 text-2xl font-bold text-[#3B1F1A] dark:text-white">
              {user.travel_posts_count ?? 0}
            </p>
          </div>

          <div className="rounded-xl border border-[#F59E0B]/15 bg-[#FFF7ED]/50 p-4 transition dark:border-[#F4511E]/15 dark:bg-[#2A1B15]">
            <div className="flex items-center gap-2 text-[#F59E0B] dark:text-[#F7C40F]">
              <MessageCircleMore size={18} />
              <span className="text-sm font-medium text-[#5A342B] dark:text-[#D6BFAF]">
                Commenti
              </span>
            </div>
            <p className="mt-2 text-2xl font-bold text-[#3B1F1A] dark:text-white">
              {user.comments_count ?? 0}
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-[#3B1F1A] dark:text-[#F7C40F]">
            Post pubblicati
          </h2>
          <p className="mt-1 text-sm text-[#5A342B] dark:text-[#D6BFAF]">
            Tutti i racconti di viaggio condivisi da questo utente.
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="rounded-2xl border border-[#F59E0B]/20 bg-white p-8 text-center shadow-sm transition dark:border-[#F4511E]/20 dark:bg-[#1F1410] dark:shadow-none">
            <p className="text-base font-medium text-[#3B1F1A] dark:text-white">
              Nessun post pubblicato.
            </p>
            <p className="mt-2 text-sm text-[#5A342B] dark:text-[#D6BFAF]">
              Quando questo utente condividerà un viaggio, lo vedrai qui.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {posts.map((post) => (
              <TravelPostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default ProfilePage
