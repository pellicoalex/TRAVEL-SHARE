import { useEffect, useState } from "react"
import { TravelPostsService } from "@/features/travel-posts/travel-posts.service"
import type {
  TravelPost,
  TravelPostsListResponse,
} from "@/features/travel-posts/travel-posts.type"
import Loader from "@/components/ui/Loader"
import Pagination from "@/components/ui/Pagination"
import TravelPostCard from "@/components/ui/TravelPostCard"
import { ScrollText } from "lucide-react"

const MyPostsPage = () => {
  const [posts, setPosts] = useState<TravelPost[]>([])
  const [meta, setMeta] = useState<TravelPostsListResponse["meta"] | null>(null)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        const response = await TravelPostsService.myPosts(page)
        setPosts(response.data)
        setMeta(response.meta)
      } finally {
        setLoading(false)
      }
    }

    void load()
  }, [page])

  if (loading) return <Loader />

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-[#F4511E]/10 p-3 text-[#F4511E] dark:bg-[#F4511E]/20 dark:text-[#F7C40F]">
          <ScrollText size={22} />
        </div>

        <div>
          <h1 className="text-3xl font-bold text-[#3B1F1A] dark:text-[#F7C40F]">
            I miei post
          </h1>
          <p className="text-sm text-[#5A342B] dark:text-[#D6BFAF]">
            Gestisci e rivedi tutti i tuoi racconti di viaggio.
          </p>
        </div>
      </div>

      {posts.length === 0 ? (
        <div className="rounded-2xl border border-[#F59E0B]/20 bg-white p-8 text-center shadow-sm transition dark:border-[#F4511E]/20 dark:bg-[#1F1410] dark:shadow-none">
          <p className="text-base font-medium text-[#3B1F1A] dark:text-white">
            Non hai ancora pubblicato nessun post.
          </p>
          <p className="mt-2 text-sm text-[#5A342B] dark:text-[#D6BFAF]">
            Quando creerai il tuo primo racconto di viaggio, lo troverai qui.
          </p>
        </div>
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {posts.map((post) => (
              <TravelPostCard key={post.id} post={post} />
            ))}
          </div>

          {meta && (
            <Pagination
              currentPage={meta.current_page}
              lastPage={meta.last_page}
              onPageChange={setPage}
            />
          )}
        </>
      )}
    </div>
  )
}

export default MyPostsPage
