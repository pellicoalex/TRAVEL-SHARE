import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"

const formSchema = z
  .object({
    firstName: z.string().min(1, "Il nome è obbligatorio"),
    lastName: z.string().min(1, "Il cognome è obbligatorio"),
    email: z.string().email("Email non valida"),
    password: z
      .string()
      .min(8, "La password deve contenere almeno 8 caratteri"),
    passwordConfirmation: z.string().min(1, "Conferma la password"),
    termsAndConditions: z.boolean().refine((value) => value === true, {
      message: "Devi accettare i termini e le condizioni",
    }),
  })
  .refine((data) => data.password === data.passwordConfirmation, {
    message: "Le password non coincidono",
    path: ["passwordConfirmation"],
  })

type RegisterFormValues = z.infer<typeof formSchema>

export default function RegisterForm() {
  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      passwordConfirmation: "",
      termsAndConditions: false,
    },
  })

  async function onSubmit(values: RegisterFormValues) {
    try {
      const payload = {
        first_name: values.firstName,
        last_name: values.lastName,
        email: values.email,
        password: values.password,
        password_confirmation: values.passwordConfirmation,
      }

      console.log(payload)

      toast(
        <pre className="mt-2 w-[340px] overflow-auto rounded-md bg-slate-950 p-4">
          <code className="text-white">{JSON.stringify(payload, null, 2)}</code>
        </pre>
      )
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
        <FieldLabel htmlFor="firstName">Nome</FieldLabel>
        <Input
          id="firstName"
          placeholder="Mario"
          {...form.register("firstName")}
        />
        <FieldError>{form.formState.errors.firstName?.message}</FieldError>
      </Field>

      <Field>
        <FieldLabel htmlFor="lastName">Cognome</FieldLabel>
        <Input
          id="lastName"
          placeholder="Rossi"
          {...form.register("lastName")}
        />
        <FieldError>{form.formState.errors.lastName?.message}</FieldError>
      </Field>

      <Field>
        <FieldLabel htmlFor="email">Email</FieldLabel>
        <Input
          id="email"
          type="email"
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
          type="password"
          placeholder="********"
          {...form.register("password")}
        />
        <FieldError>{form.formState.errors.password?.message}</FieldError>
      </Field>

      <Field>
        <FieldLabel htmlFor="passwordConfirmation">
          Conferma password
        </FieldLabel>
        <Input
          id="passwordConfirmation"
          type="password"
          placeholder="********"
          {...form.register("passwordConfirmation")}
        />
        <FieldError>
          {form.formState.errors.passwordConfirmation?.message}
        </FieldError>
      </Field>

      <Field className="flex flex-row items-start space-y-0 space-x-3 rounded-md border p-4">
        <Checkbox
          id="termsAndConditions"
          checked={form.watch("termsAndConditions")}
          onCheckedChange={(checked) =>
            form.setValue("termsAndConditions", checked === true, {
              shouldValidate: true,
              shouldDirty: true,
            })
          }
          className="w-4!"
        />
        <div className="space-y-1 leading-none">
          <FieldLabel htmlFor="termsAndConditions">
            Termini e condizioni
          </FieldLabel>
          <FieldDescription>
            Attivando la checkbox accetti i termini e le condizioni
          </FieldDescription>
          <FieldError>
            {form.formState.errors.termsAndConditions?.message}
          </FieldError>
        </div>
      </Field>

      <Button type="submit" className="w-full">
        Registrati
      </Button>
    </form>
  )
}
