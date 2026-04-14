export const countryToCode: Record<string, string> = {
  Italia: "IT",
  Italy: "IT",
  Francia: "FR",
  France: "FR",
  Spagna: "ES",
  Spain: "ES",
  Germania: "DE",
  Germany: "DE",
  Portogallo: "PT",
  Portugal: "PT",
  Brasile: "BR",
  Brazil: "BR",
  Giappone: "JP",
  Japan: "JP",
  "Stati Uniti": "US",
  "United States": "US",
  UK: "GB",
  "Regno Unito": "GB",
  "United Kingdom": "GB",
  Singapore: "SG",
}

export function getCountryCode(country?: string | null) {
  if (!country) return null
  return countryToCode[country.trim()] || null
}
