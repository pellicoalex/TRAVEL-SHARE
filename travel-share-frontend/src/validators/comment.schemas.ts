import { z } from "zod"

export const commentSchema = z.object({
  comment: z
    .string()
    .min(2, "Il commento deve contenere almeno 2 caratteri")
    .max(1000, "Il commento è troppo lungo"),
})

export type CommentFormValues = z.infer<typeof commentSchema>
