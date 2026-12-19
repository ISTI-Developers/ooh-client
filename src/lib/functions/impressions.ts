import { api } from "../axios"
import type { Period } from "../types/impressions"
import type ImpressionTrend from "../types/impressions"
export async function getImpressionTrends(
  site_code: string,
  date_from?: string,
  date_to?: string,
  period: Period = "daily"
) {
  const response = await api.get<ImpressionTrend[]>("/impressions", {
    params: {
      site_code,
      from: date_from ?? null,
      to: date_to ?? null,
      period,
    },
  })
  return response.data
}
