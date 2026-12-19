export { cn } from "cn"

export function formatNumber(
  number: string | number,
  options?: Intl.NumberFormatOptions
) {
  if (isNaN(Number(number))) {
    throw new Error("Number cannot be parsed.")
  }
  return Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    ...options,
  }).format(Number(number))
}

export function createOptions<
  T,
  TLabel extends keyof T,
  TValue extends keyof T,
>(data: T[], labelKey: TLabel, valueKey: TValue) {
  return data.map((item) => ({
    label: item[labelKey],
    value: item[valueKey],
  }))
}

export function capitalize(text: string, separator: string = " "): string {
  return text
    .split(separator)
    .map((word) =>
      word.length > 0 ? word.charAt(0).toUpperCase() + word.slice(1) : word
    )
    .join(" ")
}

