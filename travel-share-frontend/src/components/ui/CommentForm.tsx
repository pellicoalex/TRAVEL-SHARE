import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { MessageCircleMore, SendHorizonal } from "lucide-react"

import {
  commentSchema,
  type CommentFormValues,
} from "@/validators/comment.schemas"

type CommentFormProps = {
  onSubmit: (comment: string) => Promise<void>
}

const CommentForm = ({ onSubmit }: CommentFormProps) => {
  const [serverError, setServerError] = useState("")

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CommentFormValues>({
    resolver: zodResolver(commentSchema),
    defaultValues: {
      comment: "",
    },
  })

  const submitHandler = async (values: CommentFormValues) => {
    setServerError("")

    try {
      await onSubmit(values.comment)
      reset()
    } catch {
      setServerError("Non è stato possibile pubblicare il commento.")
    }
  }

  return (
    <form onSubmit={handleSubmit(submitHandler)} className="space-y-3">
      <label className="flex items-center gap-2 text-sm font-semibold text-[#3B1F1A] dark:text-[#EADFD6]">
        <MessageCircleMore
          size={16}
          className="text-[#F4511E] dark:text-[#F7C40F]"
        />
        Scrivi un commento
      </label>

      <textarea
        {...register("comment")}
        className="min-h-28 w-full rounded-lg border border-[#F59E0B]/40 bg-white px-4 py-3 text-[#3B1F1A] transition outline-none focus:border-[#F4511E] focus:ring-2 focus:ring-[#F4511E]/20 dark:border-[#F4511E]/30 dark:bg-[#2A1B15] dark:text-white dark:placeholder:text-[#C2AFA3]"
        placeholder="Racconta cosa ne pensi..."
      />

      {errors.comment && (
        <p className="text-sm text-[#F4511E] dark:text-[#FF8A65]">
          {errors.comment.message}
        </p>
      )}

      {serverError && (
        <p className="text-sm text-[#F4511E] dark:text-[#FF8A65]">
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex items-center gap-2 rounded-lg bg-[#F4511E] px-4 py-2 text-white transition hover:bg-[#F97316] disabled:opacity-50 dark:bg-[#F4511E] dark:hover:bg-[#FF6A2A]"
      >
        <SendHorizonal size={16} />
        {isSubmitting ? "Invio..." : "Pubblica commento"}
      </button>
    </form>
  )
}

export default CommentForm
