import { api } from "../axios"
import {
  type LandmarkSite,
  type LandmarkCategory,
  type Type,
  type Landmark,
} from "../types/misc"

export async function getTypes() {
  const response = await api.get<Type[]>("/misc/types")
  return response.data
}

export async function getLandmarkCategories() {
  const response = await api.get<LandmarkCategory[]>(
    "/misc/landmarks/categories"
  )
  return response.data
}

export async function getSiteLandmarks(
  site_code: string[],
  distance: number = 300
) {
  const params = new URLSearchParams({
    sites: site_code.join(","),
    d: String(distance),
  })
  const response = await api.get<Landmark[]>(`/misc/landmarks`, { params })
  return response.data
}

export async function getSiteByLandmarks(
  categories: string[],
  distance: number = 300
) {
  const params = new URLSearchParams({
    categories: categories.join(","),
    distance: String(distance),
  })

  const response = await api.get<LandmarkSite[]>("/misc/landmarks/sites", {
    params,
  })
  return response.data
}
