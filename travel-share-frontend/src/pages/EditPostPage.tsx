import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { TravelPostsService } from "@/features/travel-posts/travel-posts.service"
import type { TravelPostDetail } from "@/features/travel-posts/travel-posts.type"
import Loader from "@/components/ui/Loader"
import TravelPostForm from "@/components/ui/TravelPostForm"
import { SquarePen } from "lucide-react"

const EditPostPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [post, setPost] = useState<TravelPostDetail | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      if (!id) return

      try {
        setLoading(true)
        const data = await TravelPostsService.show(id)
        setPost(data)
      } finally {
        setLoading(false)
      }
    }

    void load()
  }, [id])

  const handleSubmit = async (formData: FormData) => {
    if (!id) return
    await TravelPostsService.update(id, formData)
    navigate(`/posts/${id}`)
  }

  if (loading) return <Loader />

  if (!post) {
    return (
      <p className="text-sm font-medium text-[#5A342B] dark:text-[#D6BFAF]">
        Post non trovato.
      </p>
    )
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* HEADER */}
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-[#F4511E]/10 p-3 text-[#F4511E] dark:bg-[#F4511E]/20 dark:text-[#F7C40F]">
          <SquarePen size={22} />
        </div>

        <div>
          <h1 className="text-3xl font-bold text-[#3B1F1A] dark:text-[#F7C40F]">
            Modifica post
          </h1>
          <p className="text-sm text-[#5A342B] dark:text-[#D6BFAF]">
            Aggiorna il tuo racconto di viaggio e migliora i dettagli del post.
          </p>
        </div>
      </div>

      {/* FORM */}
      <TravelPostForm
        initialValues={post}
        onSubmit={handleSubmit}
        submitLabel="Salva modifiche"
      />
    </div>
  )
}

export default EditPostPage
