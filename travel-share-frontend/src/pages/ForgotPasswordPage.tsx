import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useState } from "react"
import { getLaravelErrorMessage } from "@/lib/errors"
import { forgotPassword } from "@/features/auth/password"
import { KeyRound, Mail } from "lucide-react"

const schema = z.object({
  email: z.string().email("Email non valida"),
})

type FormData = z.infer<typeof schema>

export default function ForgotPasswordPage() {
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    setMessage("")
    setError("")

    try {
      const res = await forgotPassword(data)
      setMessage(res.message)
    } catch (err) {
      setError(getLaravelErrorMessage(err))
    }
  }

  return (
    <div className="mx-auto max-w-md rounded-2xl bg-white p-8 shadow-md transition dark:bg-[#1F1410] dark:shadow-none dark:ring-1 dark:ring-[#F4511E]/15">
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-[#F4511E]/10 p-3 text-[#F4511E] dark:bg-[#F4511E]/20 dark:text-[#F7C40F]">
          <KeyRound size={22} />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-[#3B1F1A] dark:text-[#F7C40F]">
            Password dimenticata
          </h1>
          <p className="text-sm text-[#5A342B] dark:text-[#D6BFAF]">
            Ti invieremo un link per reimpostare la password
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#3B1F1A] dark:text-[#EADFD6]">
            <Mail size={16} className="text-[#F97316] dark:text-[#F7C40F]" />
            Email
          </label>

          <input
            type="email"
            placeholder="mario.rossi@example.com"
            {...register("email")}
            className="w-full rounded-lg border border-[#F59E0B]/35 bg-white px-4 py-3 text-[#3B1F1A] transition outline-none focus:border-[#F4511E] focus:ring-2 focus:ring-[#F4511E]/20 dark:border-[#F4511E]/30 dark:bg-[#2A1B15] dark:text-white dark:placeholder:text-[#C2AFA3]"
          />

          {errors.email && (
            <p className="mt-2 text-sm text-[#F4511E] dark:text-[#FF8A65]">
              {errors.email.message}
            </p>
          )}
        </div>

        {message && (
          <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 dark:border-green-500/20 dark:bg-green-500/10 dark:text-green-300">
            {message}
          </div>
        )}

        {error && (
          <div className="rounded-lg border border-[#F4511E]/15 bg-[#F4511E]/10 px-4 py-3 text-sm text-[#B93815] dark:border-[#F4511E]/25 dark:bg-[#F4511E]/15 dark:text-[#FFD2C2]">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#F4511E] px-4 py-3 font-semibold text-white transition hover:bg-[#F97316] disabled:opacity-50 dark:bg-[#F4511E] dark:hover:bg-[#FF6A2A]"
        >
          <KeyRound size={18} />
          {isSubmitting ? "Invio..." : "Invia link"}
        </button>
      </form>
    </div>
  )
}
