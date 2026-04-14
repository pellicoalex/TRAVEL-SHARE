import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  travelPostSchema,
  type TravelPostFormValues,
} from "@/validators/travel-post.schemas"
import type { TravelPost } from "@/features/travel-posts/travel-posts.type"
import {
  Image as ImageIcon,
  MapPin,
  NotebookPen,
  Save,
  ScrollText,
  Type,
} from "lucide-react"
import { getLaravelErrorMessage } from "@/lib/errors"

type TravelPostFormProps = {
  initialValues?: Partial<TravelPost>
  onSubmit: (formData: FormData) => Promise<void>
  submitLabel: string
}

const TravelPostForm = ({
  initialValues,
  onSubmit,
  submitLabel,
}: TravelPostFormProps) => {
  const [serverError, setServerError] = useState("")
  const [preview, setPreview] = useState<string | null>(
    initialValues?.image_url
      ? `http://localhost:8000${initialValues.image_url}`
      : null
  )

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TravelPostFormValues>({
    resolver: zodResolver(travelPostSchema),
    defaultValues: {
      title: initialValues?.title ?? "",
      location: initialValues?.location ?? "",
      country: initialValues?.country ?? "",
      description: initialValues?.description ?? "",
    },
  })

  const submitHandler = async (values: TravelPostFormValues) => {
    setServerError("")

    try {
      const formData = new FormData()
      formData.append("title", values.title)
      formData.append("location", values.location)
      formData.append("country", values.country)
      formData.append("description", values.description)

      const fileInput = (values.image as FileList | undefined)?.[0]
      if (fileInput) {
        formData.append("image", fileInput)
      }

      await onSubmit(formData)
    } catch (error) {
      setServerError(getLaravelErrorMessage(error))
    }
  }

  return (
    <form
      onSubmit={handleSubmit(submitHandler)}
      className="space-y-5 rounded-2xl border border-[#F59E0B]/20 bg-white p-6 shadow-md transition dark:border-[#F4511E]/20 dark:bg-[#1F1410] dark:shadow-none"
    >
      <div>
        <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#3B1F1A] dark:text-[#EADFD6]">
          <Type size={16} className="text-[#F4511E] dark:text-[#F7C40F]" />
          Titolo
        </label>
        <input
          {...register("title")}
          placeholder="Es. Weekend indimenticabile a Roma"
          className="w-full rounded-lg border border-[#F59E0B]/35 bg-white px-4 py-3 text-[#3B1F1A] transition outline-none focus:border-[#F4511E] focus:ring-2 focus:ring-[#F4511E]/20 dark:border-[#F4511E]/30 dark:bg-[#2A1B15] dark:text-white dark:placeholder:text-[#C2AFA3]"
        />
        {errors.title && (
          <p className="mt-2 text-sm text-[#F4511E] dark:text-[#FF8A65]">
            {errors.title.message}
          </p>
        )}
      </div>

      <div>
        <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#3B1F1A] dark:text-[#EADFD6]">
          <MapPin size={16} className="text-[#F97316] dark:text-[#F7C40F]" />
          Località
        </label>
        <input
          {...register("location")}
          placeholder="Es. Roma"
          className="w-full rounded-lg border border-[#F59E0B]/35 bg-white px-4 py-3 text-[#3B1F1A] transition outline-none focus:border-[#F4511E] focus:ring-2 focus:ring-[#F4511E]/20 dark:border-[#F4511E]/30 dark:bg-[#2A1B15] dark:text-white dark:placeholder:text-[#C2AFA3]"
        />
        {errors.location && (
          <p className="mt-2 text-sm text-[#F4511E] dark:text-[#FF8A65]">
            {errors.location.message}
          </p>
        )}
      </div>

      <div>
        <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#3B1F1A] dark:text-[#EADFD6]">
          <ScrollText
            size={16}
            className="text-[#F59E0B] dark:text-[#F7C40F]"
          />
          Paese
        </label>
        <input
          {...register("country")}
          placeholder="Es. Italia"
          className="w-full rounded-lg border border-[#F59E0B]/35 bg-white px-4 py-3 text-[#3B1F1A] transition outline-none focus:border-[#F4511E] focus:ring-2 focus:ring-[#F4511E]/20 dark:border-[#F4511E]/30 dark:bg-[#2A1B15] dark:text-white dark:placeholder:text-[#C2AFA3]"
        />
        {errors.country && (
          <p className="mt-2 text-sm text-[#F4511E] dark:text-[#FF8A65]">
            {errors.country.message}
          </p>
        )}
      </div>

      <div>
        <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#3B1F1A] dark:text-[#EADFD6]">
          <NotebookPen
            size={16}
            className="text-[#F4511E] dark:text-[#F7C40F]"
          />
          Descrizione
        </label>
        <textarea
          {...register("description")}
          placeholder="Racconta il tuo viaggio, cosa hai visto, cosa ti ha colpito..."
          className="min-h-40 w-full rounded-lg border border-[#F59E0B]/35 bg-white px-4 py-3 text-[#3B1F1A] transition outline-none focus:border-[#F4511E] focus:ring-2 focus:ring-[#F4511E]/20 dark:border-[#F4511E]/30 dark:bg-[#2A1B15] dark:text-white dark:placeholder:text-[#C2AFA3]"
        />
        {errors.description && (
          <p className="mt-2 text-sm text-[#F4511E] dark:text-[#FF8A65]">
            {errors.description.message}
          </p>
        )}
      </div>

      <div>
        <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#3B1F1A] dark:text-[#EADFD6]">
          <ImageIcon size={16} className="text-[#F97316] dark:text-[#F7C40F]" />
          Immagine
        </label>
        <input
          type="file"
          accept="image/*"
          {...register("image")}
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) {
              setPreview(URL.createObjectURL(file))
            }
          }}
          className="w-full rounded-lg border border-[#F59E0B]/35 bg-white px-4 py-3 text-[#5A342B] transition file:mr-4 file:rounded-md file:border-0 file:bg-[#F4511E] file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-[#F97316] dark:border-[#F4511E]/30 dark:bg-[#2A1B15] dark:text-[#D6BFAF] dark:file:bg-[#F4511E] dark:hover:file:bg-[#FF6A2A]"
        />
      </div>

      {preview && (
        <div className="overflow-hidden rounded-xl border border-[#F59E0B]/25 dark:border-[#F4511E]/20">
          <img
            src={preview}
            alt="Preview"
            className="h-64 w-full object-cover"
          />
        </div>
      )}

      {serverError && (
        <div className="rounded-lg border border-[#F4511E]/15 bg-[#F4511E]/10 px-4 py-3 text-sm text-[#B93815] dark:border-[#F4511E]/25 dark:bg-[#F4511E]/15 dark:text-[#FFD2C2]">
          {serverError}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex items-center justify-center gap-2 rounded-lg bg-[#F4511E] px-5 py-3 font-semibold text-white transition hover:bg-[#F97316] disabled:opacity-50 dark:bg-[#F4511E] dark:hover:bg-[#FF6A2A]"
      >
        <Save size={18} />
        {isSubmitting ? "Salvataggio..." : submitLabel}
      </button>
    </form>
  )
}

export default TravelPostForm
