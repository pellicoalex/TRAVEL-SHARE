import { useNavigate } from "react-router-dom"
import { TravelPostsService } from "@/features/travel-posts/travel-posts.service"
import TravelPostForm from "@/components/ui/TravelPostForm"
import { FilePlus2 } from "lucide-react"

const CreatePostPage = () => {
  const navigate = useNavigate()

  const handleSubmit = async (formData: FormData) => {
    const response = await TravelPostsService.create(formData)
    navigate(`/posts/${response.post.id}`)
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-[#F4511E]/10 p-3 text-[#F4511E] dark:bg-[#F4511E]/20 dark:text-[#F7C40F]">
          <FilePlus2 size={22} />
        </div>

        <div>
          <h1 className="text-3xl font-bold text-[#3B1F1A] dark:text-[#F7C40F]">
            Crea un nuovo post
          </h1>
          <p className="text-sm text-[#5A342B] dark:text-[#D6BFAF]">
            Condividi la tua esperienza di viaggio con la community
          </p>
        </div>
      </div>

      <TravelPostForm onSubmit={handleSubmit} submitLabel="Pubblica post" />
    </div>
  )
}

export default CreatePostPage
