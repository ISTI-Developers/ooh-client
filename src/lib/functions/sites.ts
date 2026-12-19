import { api } from "../axios"
import type { Site } from "../schema/site.schema"
import type { AverageImpressions } from "../types/impressions"

export async function getSites() {
  const response = await api.get<Site[]>("/sites")
  return response.data
}
export async function getSite(id: string) {
  const response = await api.get<
    Site & {
      impressions: AverageImpressions
    }
  >(`/sites/${id}`)
  return response.data
}
