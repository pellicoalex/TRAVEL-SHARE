import { z } from "zod"

export const loginSchema = z.object({
  email: z.string().email("Email non valida"),
  password: z.string().min(1, "La password è obbligatoria"),
})

export const registerSchema = z
  .object({
    first_name: z.string().min(1, "Il nome è obbligatorio"),
    last_name: z.string().min(1, "Il cognome è obbligatorio"),
    email: z.string().email("Email non valida"),
    password: z
      .string()
      .min(8, "La password deve contenere almeno 8 caratteri"),
    password_confirmation: z
      .string()
      .min(1, "La conferma password è obbligatoria"),
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: "Le password non coincidono",
    path: ["password_confirmation"],
  })

export type LoginFormValues = z.infer<typeof loginSchema>
export type RegisterFormValues = z.infer<typeof registerSchema>
