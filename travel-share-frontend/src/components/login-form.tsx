import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { AuthService } from "@/features/auth/auth.service"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Link } from "react-router"
import { toast } from "sonner"
import { z } from "zod"

export const loginFormSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
})

export default function LoginForm() {
  const form = useForm<z.infer<typeof loginFormSchema>>({
    resolver: zodResolver(loginFormSchema),
  })

  async function onSubmit(values: z.infer<typeof loginFormSchema>) {
    try {
      await AuthService.login(values)
      toast("Login effettuato")
    } catch (error) {
      console.error("Form submission error", error)
      toast.error("Failed to submit the form. Please try again.")
    }
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="mx-auto max-w-3xl space-y-4"
    >
      <Field>
        <FieldLabel htmlFor="email">Email</FieldLabel>
        <Input
          id="email"
          placeholder="mario.rossi@example.com"
          inputMode="email"
          {...form.register("email")}
        />
        <FieldError>{form.formState.errors.email?.message}</FieldError>
      </Field>

      <Field>
        <FieldLabel htmlFor="password">Password</FieldLabel>
        <Input
          id="password"
          placeholder="********"
          type="password"
          {...form.register("password")}
        />
        <FieldError>{form.formState.errors.password?.message}</FieldError>
      </Field>

      <Link to="/password-recovery" className="inline-block">
        Password dimenticata?
      </Link>

      <Button type="submit" className="w-full">
        Accedi
      </Button>

      {/* Divider */}
      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-border" />
        <span className="text-sm text-muted-foreground">oppure</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      {/* OAuth Buttons */}
      <div className="space-y-2">
        {/* GOOGLE */}
        <Button
          type="button"
          variant="outline"
          className="flex w-full items-center gap-2"
          onClick={() => AuthService.loginWithGoogle()}
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google"
            className="h-5 w-5"
          />
          Continua con Google
        </Button>

        {/* GITHUB */}
        <Button
          type="button"
          variant="outline"
          className="flex w-full items-center gap-2"
          onClick={() => AuthService.loginWithGitHub()}
        >
          <img
            src="https://www.svgrepo.com/show/512317/github-142.svg"
            alt="GitHub"
            className="h-5 w-5"
          />
          Continua con GitHub
        </Button>
      </div>
    </form>
  )
}
