import { useSearchParams, useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { getLaravelErrorMessage } from "@/lib/errors"
import { Eye, EyeOff, LockKeyhole } from "lucide-react"
import { resetPassword } from "@/features/auth/password"

const schema = z
  .object({
    password: z.string().min(8, "Min 8 caratteri"),
    password_confirmation: z.string(),
  })
  .refine((d) => d.password === d.password_confirmation, {
    message: "Le password non coincidono",
    path: ["password_confirmation"],
  })

type FormData = z.infer<typeof schema>

export default function ResetPasswordPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()

  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const token = params.get("token") || ""
  const email = params.get("email") || ""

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
      const res = await resetPassword({
        email,
        token,
        password: data.password,
        password_confirmation: data.password_confirmation,
      })

      setMessage(res.message)

      setTimeout(() => navigate("/login"), 1500)
    } catch (err) {
      setError(getLaravelErrorMessage(err))
    }
  }

  if (!token || !email) {
    return <p>Link non valido</p>
  }

  return (
    <div className="mx-auto max-w-md rounded-2xl bg-white p-8 shadow-md transition dark:bg-[#1F1410] dark:shadow-none dark:ring-1 dark:ring-[#F4511E]/15">
      {/* HEADER */}
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-[#F4511E]/10 p-3 text-[#F4511E] dark:bg-[#F4511E]/20 dark:text-[#F7C40F]">
          <LockKeyhole size={22} />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-[#3B1F1A] dark:text-[#F7C40F]">
            Reset password
          </h1>
          <p className="text-sm text-[#5A342B] dark:text-[#D6BFAF]">{email}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* PASSWORD */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-[#3B1F1A] dark:text-[#EADFD6]">
            Nuova password
          </label>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              {...register("password")}
              placeholder="********"
              className="w-full rounded-lg border border-[#F59E0B]/35 bg-white px-4 py-3 pr-12 text-[#3B1F1A] outline-none focus:border-[#F4511E] focus:ring-2 focus:ring-[#F4511E]/20 dark:border-[#F4511E]/30 dark:bg-[#2A1B15] dark:text-white"
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-[#F4511E]"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {errors.password && (
            <p className="mt-2 text-sm text-[#F4511E]">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* CONFIRM PASSWORD */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-[#3B1F1A] dark:text-[#EADFD6]">
            Conferma password
          </label>

          <div className="relative">
            <input
              type={showConfirm ? "text" : "password"}
              {...register("password_confirmation")}
              placeholder="********"
              className="w-full rounded-lg border border-[#F59E0B]/35 bg-white px-4 py-3 pr-12 text-[#3B1F1A] outline-none focus:border-[#F4511E] focus:ring-2 focus:ring-[#F4511E]/20 dark:border-[#F4511E]/30 dark:bg-[#2A1B15] dark:text-white"
            />

            <button
              type="button"
              onClick={() => setShowConfirm((prev) => !prev)}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-[#F4511E]"
            >
              {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {errors.password_confirmation && (
            <p className="mt-2 text-sm text-[#F4511E]">
              {errors.password_confirmation.message}
            </p>
          )}
        </div>

        {/* MESSAGE */}
        {message && (
          <div className="rounded-lg bg-green-100 px-4 py-2 text-green-700">
            {message}
          </div>
        )}

        {error && (
          <div className="rounded-lg bg-red-100 px-4 py-2 text-red-700">
            {error}
          </div>
        )}

        {/* BUTTON */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-[#F4511E] px-4 py-3 font-semibold text-white transition hover:bg-[#F97316] disabled:opacity-50"
        >
          {isSubmitting ? "Salvataggio..." : "Reset password"}
        </button>
      </form>
    </div>
  )
}
