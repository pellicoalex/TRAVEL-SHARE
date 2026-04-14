import { z } from "zod"

export const travelPostSchema = z.object({
  title: z
    .string()
    .min(3, "Il titolo deve contenere almeno 3 caratteri")
    .max(255),
  location: z.string().min(2, "La località è obbligatoria").max(255),
  country: z.string().min(2, "Il paese è obbligatorio").max(255),
  description: z
    .string()
    .min(20, "La descrizione deve contenere almeno 20 caratteri")
    .max(5000, "La descrizione è troppo lunga"),
  image: z.custom<FileList | undefined>().optional(),
})

export type TravelPostFormValues = z.infer<typeof travelPostSchema>
