export const getLaravelErrorMessage = (error: any): string => {
  const response = error?.response?.data

  if (response?.errors) {
    const firstField = Object.keys(response.errors)[0]
    const firstMessage = response.errors[firstField]?.[0]
    if (firstMessage) return firstMessage
  }

  return response?.message || "Si è verificato un errore."
}
