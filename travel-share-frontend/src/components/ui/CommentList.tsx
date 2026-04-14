import type { Comment } from "@/features/comments/comments.type"
import { useAuth } from "@/context/auth-context"
import { CalendarDays, Trash2, UserRound } from "lucide-react"
import { formatDate } from "@/lib/format"

type CommentListProps = {
  comments: Comment<{
    user?: {
      id: number
      first_name: string
      last_name: string
    }
  }>[]
  onDelete?: (id: number) => Promise<void>
}

const CommentList = ({ comments, onDelete }: CommentListProps) => {
  const { user } = useAuth()

  if (!comments.length) {
    return (
      <p className="text-sm text-[#5A342B] dark:text-[#D6BFAF]">
        Nessun commento per ora.
      </p>
    )
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => {
        const canDelete = user?.id === comment.user?.id

        return (
          <div
            key={comment.id}
            className="rounded-xl border border-[#F59E0B]/25 bg-white p-4 shadow-sm transition dark:border-[#F4511E]/20 dark:bg-[#2A1B15] dark:shadow-none"
          >
            <div className="mb-2 flex items-center justify-between gap-3">
              <div className="space-y-1">
                <p className="flex items-center gap-2 font-semibold text-[#3B1F1A] dark:text-white">
                  <UserRound
                    size={16}
                    className="text-[#F4511E] dark:text-[#F7C40F]"
                  />
                  {comment.user
                    ? `${comment.user.first_name} ${comment.user.last_name}`
                    : "Utente"}
                </p>

                <p className="flex items-center gap-2 text-xs text-[#5A342B] dark:text-[#D6BFAF]">
                  <CalendarDays
                    size={14}
                    className="text-[#F59E0B] dark:text-[#F7C40F]"
                  />
                  {formatDate(comment.created_at)}
                </p>
              </div>

              {canDelete && onDelete && (
                <button
                  onClick={() => onDelete(comment.id)}
                  className="flex items-center gap-2 text-sm font-medium text-[#F4511E] transition hover:text-[#F97316] dark:text-[#FF9A76] dark:hover:text-[#FFD54A]"
                >
                  <Trash2 size={14} />
                  Elimina
                </button>
              )}
            </div>

            <p className="text-sm leading-relaxed text-[#5A342B] dark:text-[#EADFD6]">
              {comment.comment}
            </p>
          </div>
        )
      })}
    </div>
  )
}

export default CommentList
