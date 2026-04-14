import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "@/context/auth-context"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { loginSchema, type LoginFormValues } from "@/validators/auth.schemas"
import { LockKeyhole, LogIn, Mail, Eye, EyeOff } from "lucide-react"
import { useState } from "react"
import { getLaravelErrorMessage } from "@/lib/errors"

const LoginPage = () => {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [serverError, setServerError] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "mario@example.com",
      password: "password123",
    },
  })

  const onSubmit = async (values: LoginFormValues) => {
    setServerError("")

    try {
      await login(values.email, values.password)
      navigate("/")
    } catch (error) {
      setServerError(getLaravelErrorMessage(error))
    }
  }

  return (
    <div className="mx-auto max-w-md rounded-2xl bg-white p-8 shadow-md transition dark:bg-[#1F1410] dark:shadow-none dark:ring-1 dark:ring-[#F4511E]/15">
      {/* HEADER */}
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-[#F4511E]/10 p-3 text-[#F4511E] dark:bg-[#F4511E]/20 dark:text-[#F7C40F]">
          <LogIn size={22} />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-[#3B1F1A] dark:text-[#F7C40F]">
            Accedi
          </h1>
          <p className="text-sm text-[#5A342B] dark:text-[#D6BFAF]">
            Entra nella tua area personale
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* EMAIL */}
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

        {/* PASSWORD */}
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#3B1F1A] dark:text-[#EADFD6]">
            <LockKeyhole
              size={16}
              className="text-[#F4511E] dark:text-[#F7C40F]"
            />
            Password
          </label>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="********"
              {...register("password")}
              className="w-full rounded-lg border border-[#F59E0B]/35 bg-white px-4 py-3 pr-12 text-[#3B1F1A] transition outline-none focus:border-[#F4511E] focus:ring-2 focus:ring-[#F4511E]/20 dark:border-[#F4511E]/30 dark:bg-[#2A1B15] dark:text-white dark:placeholder:text-[#C2AFA3]"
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
            <p className="mt-2 text-sm text-[#F4511E] dark:text-[#FF8A65]">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* ERROR */}
        {serverError && (
          <div className="rounded-lg border border-[#F4511E]/15 bg-[#F4511E]/10 px-4 py-3 text-sm text-[#B93815] dark:border-[#F4511E]/25 dark:bg-[#F4511E]/15 dark:text-[#FFD2C2]">
            {serverError}
          </div>
        )}

        {/* BUTTON */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#F4511E] px-4 py-3 font-semibold text-white transition hover:bg-[#F97316] disabled:opacity-50 dark:bg-[#F4511E] dark:hover:bg-[#FF6A2A]"
        >
          <LogIn size={18} />
          {isSubmitting ? "Accesso..." : "Login"}
        </button>
      </form>

      {/* LINKS */}
      <p className="mt-4 text-sm text-[#5A342B] dark:text-[#D6BFAF]">
        Non hai un account?{" "}
        <Link
          to="/register"
          className="font-semibold text-[#F4511E] transition hover:text-[#F97316] dark:text-[#F7C40F] dark:hover:text-[#FFD54A]"
        >
          Registrati
        </Link>
      </p>

      <p className="mt-2 text-sm">
        <Link to="/forgot-password" className="text-[#F4511E]">
          Password dimenticata?
        </Link>
      </p>
    </div>
  )
}

export default LoginPage
