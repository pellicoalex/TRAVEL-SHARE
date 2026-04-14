import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { CommentsService } from "@/features/comments/comments.service"
import { LikesService } from "@/features/likes/likes.service"
import { TravelPostsService } from "@/features/travel-posts/travel-posts.service"
import type { Comment } from "@/features/comments/comments.type"
import type { TravelPostDetail } from "@/features/travel-posts/travel-posts.type"
import Loader from "@/components/ui/Loader"
import { useAuth } from "@/context/auth-context"
import {
  CalendarDays,
  FilePenLine,
  Heart,
  Image as ImageIcon,
  MapPin,
  Trash2,
  UserRound,
} from "lucide-react"
import { formatDate } from "@/lib/format"
import CommentList from "@/components/ui/CommentList"
import CommentForm from "@/components/ui/CommentForm"

const PostDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, isAuthenticated } = useAuth()

  const [post, setPost] = useState<TravelPostDetail | null>(null)
  const [loading, setLoading] = useState(true)

  const loadPost = async () => {
    if (!id) return
    const data = await TravelPostsService.show(id)
    setPost(data)
  }

  useEffect(() => {
    const init = async () => {
      try {
        setLoading(true)
        await loadPost()
      } finally {
        setLoading(false)
      }
    }

    void init()
  }, [id])

  const handleLike = async () => {
    if (!post || !isAuthenticated) return

    try {
      const response = await LikesService.toggle({ travel_post_id: post.id })

      setPost((prev) =>
        prev
          ? {
              ...prev,
              liked_by_auth_user: response.liked,
              likes_count: response.likes_count,
            }
          : prev
      )
    } catch (error) {
      console.error("Errore durante il like:", error)
    }
  }

  const handleCommentSubmit = async (comment: string) => {
    if (!post) return
    await CommentsService.create({ travel_post_id: post.id, comment })
    await loadPost()
  }

  const handleCommentDelete = async (commentId: number) => {
    await CommentsService.delete(commentId)
    setPost((prev) =>
      prev
        ? {
            ...prev,
            comments: (prev.comments ?? []).filter(
              (comment: Comment) => comment.id !== commentId
            ),
            comments_count: Math.max((prev.comments_count ?? 1) - 1, 0),
          }
        : prev
    )
  }

  const handleDeletePost = async () => {
    if (!post) return
    await TravelPostsService.delete(post.id)
    navigate("/")
  }

  if (loading) return <Loader />

  if (!post) {
    return (
      <p className="text-sm font-medium text-[#5A342B] dark:text-[#D6BFAF]">
        Post non trovato.
      </p>
    )
  }

  const isOwner = user?.id === post.user?.id

  return (
    <div className="space-y-8">
      <article className="overflow-hidden rounded-3xl border border-[#F59E0B]/20 bg-white shadow-md transition dark:border-[#F4511E]/20 dark:bg-[#1F1410] dark:shadow-none">
        {post.image_url ? (
          <img
            src={`http://localhost:8000${post.image_url}`}
            alt={post.title}
            className="h-80 w-full object-cover"
          />
        ) : (
          <div className="flex h-80 items-center justify-center bg-[#F59E0B]/10 text-[#F4511E] dark:bg-[#F4511E]/10 dark:text-[#F7C40F]">
            <ImageIcon size={72} />
          </div>
        )}

        <div className="space-y-5 p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-[#3B1F1A] dark:text-[#F7C40F]">
                {post.title}
              </h1>

              <p className="mt-2 flex items-center gap-2 text-[#5A342B] dark:text-[#D6BFAF]">
                <MapPin
                  size={16}
                  className="text-[#F97316] dark:text-[#F7C40F]"
                />
                {post.location}, {post.country}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {isAuthenticated && (
                <button
                  onClick={handleLike}
                  className="flex items-center gap-2 rounded-lg bg-[#F4511E]/10 px-4 py-2 font-medium text-[#F4511E] transition hover:bg-[#F4511E]/20 dark:bg-[#F4511E]/15 dark:text-[#F7C40F] dark:hover:bg-[#F4511E]/25"
                >
                  <Heart
                    size={16}
                    fill={post.liked_by_auth_user ? "currentColor" : "none"}
                  />
                  {post.likes_count ?? 0}
                </button>
              )}

              {isOwner && (
                <>
                  <button
                    onClick={() => navigate(`/posts/${post.id}/edit`)}
                    className="flex items-center gap-2 rounded-lg bg-[#F59E0B]/15 px-4 py-2 font-medium text-[#A16207] transition hover:bg-[#F59E0B]/25 dark:bg-[#F59E0B]/15 dark:text-[#F7C40F] dark:hover:bg-[#F59E0B]/25"
                  >
                    <FilePenLine size={16} />
                    Modifica
                  </button>

                  <button
                    onClick={handleDeletePost}
                    className="flex items-center gap-2 rounded-lg bg-[#F4511E]/10 px-4 py-2 font-medium text-[#F4511E] transition hover:bg-[#F4511E]/20 dark:bg-[#F4511E]/15 dark:text-[#FF9A76] dark:hover:bg-[#F4511E]/25"
                  >
                    <Trash2 size={16} />
                    Elimina
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-5 text-sm text-[#5A342B] dark:text-[#D6BFAF]">
            <span className="flex items-center gap-2">
              <UserRound
                size={16}
                className="text-[#F4511E] dark:text-[#F7C40F]"
              />
              {post.user
                ? `${post.user.first_name} ${post.user.last_name}`
                : "Utente"}
            </span>

            <span className="flex items-center gap-2">
              <CalendarDays
                size={16}
                className="text-[#F59E0B] dark:text-[#F7C40F]"
              />
              {formatDate(post.created_at)}
            </span>
          </div>

          <p className="leading-7 whitespace-pre-line text-[#5A342B] dark:text-[#EADFD6]">
            {post.description}
          </p>
        </div>
      </article>

      <section className="space-y-5 rounded-2xl border border-[#F59E0B]/20 bg-white p-6 shadow-md transition dark:border-[#F4511E]/20 dark:bg-[#1F1410] dark:shadow-none">
        <h2 className="text-2xl font-bold text-[#3B1F1A] dark:text-[#F7C40F]">
          Commenti ({post.comments_count ?? 0})
        </h2>

        {isAuthenticated && <CommentForm onSubmit={handleCommentSubmit} />}

        <CommentList
          comments={post.comments ?? []}
          onDelete={handleCommentDelete}
        />
      </section>
    </div>
  )
}

export default PostDetailPage
