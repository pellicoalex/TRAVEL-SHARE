import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "@/context/auth-context"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  registerSchema,
  type RegisterFormValues,
} from "@/validators/auth.schemas"
import {
  LockKeyhole,
  Mail,
  UserRound,
  UserPlus,
  Eye,
  EyeOff,
} from "lucide-react"
import { useState } from "react"
import { getLaravelErrorMessage } from "@/lib/errors"

const RegisterPage = () => {
  const { register: registerUser } = useAuth()
  const navigate = useNavigate()
  const [serverError, setServerError] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      password: "",
      password_confirmation: "",
    },
  })

  const onSubmit = async (values: RegisterFormValues) => {
    setServerError("")

    try {
      await registerUser(
        values.first_name,
        values.last_name,
        values.email,
        values.password,
        values.password_confirmation
      )

      setServerError("")
      navigate("/")
    } catch (error) {
      setServerError(getLaravelErrorMessage(error))
    }
  }

  return (
    <div className="mx-auto max-w-md rounded-2xl bg-white p-8 shadow-md transition dark:bg-[#1F1410] dark:shadow-none dark:ring-1 dark:ring-[#F4511E]/15">
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-[#F4511E]/10 p-3 text-[#F4511E] dark:bg-[#F4511E]/20 dark:text-[#F7C40F]">
          <UserPlus size={22} />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-[#3B1F1A] dark:text-[#F7C40F]">
            Registrati
          </h1>
          <p className="text-sm text-[#5A342B] dark:text-[#D6BFAF]">
            Crea il tuo account TravelShare
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#3B1F1A] dark:text-[#EADFD6]">
            <UserRound
              size={16}
              className="text-[#F4511E] dark:text-[#F7C40F]"
            />
            Nome
          </label>
          <input
            type="text"
            placeholder="Mario"
            {...register("first_name")}
            className="w-full rounded-lg border border-[#F59E0B]/35 bg-white px-4 py-3 text-[#3B1F1A] transition outline-none focus:border-[#F4511E] focus:ring-2 focus:ring-[#F4511E]/20 dark:border-[#F4511E]/30 dark:bg-[#2A1B15] dark:text-white dark:placeholder:text-[#C2AFA3]"
          />
          {errors.first_name && (
            <p className="mt-2 text-sm text-[#F4511E] dark:text-[#FF8A65]">
              {errors.first_name.message}
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#3B1F1A] dark:text-[#EADFD6]">
            <UserRound
              size={16}
              className="text-[#F97316] dark:text-[#F7C40F]"
            />
            Cognome
          </label>
          <input
            type="text"
            placeholder="Rossi"
            {...register("last_name")}
            className="w-full rounded-lg border border-[#F59E0B]/35 bg-white px-4 py-3 text-[#3B1F1A] transition outline-none focus:border-[#F4511E] focus:ring-2 focus:ring-[#F4511E]/20 dark:border-[#F4511E]/30 dark:bg-[#2A1B15] dark:text-white dark:placeholder:text-[#C2AFA3]"
          />
          {errors.last_name && (
            <p className="mt-2 text-sm text-[#F4511E] dark:text-[#FF8A65]">
              {errors.last_name.message}
            </p>
          )}
        </div>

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
              className="absolute top-1/2 right-3 -translate-y-1/2 text-[#F4511E] dark:text-[#F7C40F]"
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

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#3B1F1A] dark:text-[#EADFD6]">
            <LockKeyhole
              size={16}
              className="text-[#F4511E] dark:text-[#F7C40F]"
            />
            Conferma password
          </label>

          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="********"
              {...register("password_confirmation")}
              className="w-full rounded-lg border border-[#F59E0B]/35 bg-white px-4 py-3 pr-12 text-[#3B1F1A] transition outline-none focus:border-[#F4511E] focus:ring-2 focus:ring-[#F4511E]/20 dark:border-[#F4511E]/30 dark:bg-[#2A1B15] dark:text-white dark:placeholder:text-[#C2AFA3]"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-[#F4511E] dark:text-[#F7C40F]"
            >
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {errors.password_confirmation && (
            <p className="mt-2 text-sm text-[#F4511E] dark:text-[#FF8A65]">
              {errors.password_confirmation.message}
            </p>
          )}
        </div>

        {serverError && (
          <div className="rounded-lg border border-[#F4511E]/15 bg-[#F4511E]/10 px-4 py-3 text-sm text-[#B93815] dark:border-[#F4511E]/25 dark:bg-[#F4511E]/15 dark:text-[#FFD2C2]">
            {serverError}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#F4511E] px-4 py-3 font-semibold text-white transition hover:bg-[#F97316] disabled:opacity-50 dark:bg-[#F4511E] dark:hover:bg-[#FF6A2A]"
        >
          <UserPlus size={18} />
          {isSubmitting ? "Registrazione..." : "Crea account"}
        </button>
      </form>

      <p className="mt-4 text-sm text-[#5A342B] dark:text-[#D6BFAF]">
        Hai già un account?{" "}
        <Link
          to="/login"
          className="font-semibold text-[#F4511E] transition hover:text-[#F97316] dark:text-[#F7C40F] dark:hover:text-[#FFD54A]"
        >
          Login
        </Link>
      </p>
    </div>
  )
}

export default RegisterPage
