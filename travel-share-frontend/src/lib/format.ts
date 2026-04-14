export const formatDate = (value?: string) => {
  if (!value) return ""

  return new Date(value).toLocaleDateString("it-IT", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })
}
