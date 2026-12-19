import {
  getLandmarkCategories,
  getSiteByLandmarks,
  getSiteLandmarks,
  getTypes,
} from "@/lib/functions/misc"
import { useQuery, useQueryClient } from "@tanstack/react-query"

export const useTypes = () => {
  return useQuery({
    queryKey: ["types"],
    queryFn: getTypes,
  })
}

export const useType = (id: number) => {
  const queryClient = useQueryClient()
  const { data = [], isLoading } = useTypes()

  if (isLoading) return

  const type = data.find((type) => type.type_id === id)
  if (type) {
    queryClient.setQueryData(["types", id], type)
    return type
  }
  return
}

export const useLandmarkCategories = () => {
  return useQuery({
    queryKey: ["landmarks", "categories"],
    queryFn: getLandmarkCategories,
  })
}

export const useSiteLandmarks = (
  site_code: string[],
  distance?: number,
  enabled?: boolean
) => {
  return useQuery({
    queryKey: ["landmarks", site_code, distance],
    queryFn: async () => getSiteLandmarks(site_code, distance),
    enabled,
  })
}
export const useSitesByLandmarks = (
  categories: string[],
  distance?: number,
  enabled: boolean = true
) => {
  return useQuery({
    queryKey: ["landmarks", categories, distance],
    queryFn: async () => getSiteByLandmarks(categories, distance),
    enabled: categories.length > 0 && enabled,
  })
}
