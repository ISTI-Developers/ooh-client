import type { AreaProps } from "@/components/select/area-selector"
import { type CityProps } from "@/components/select/city-selector"
import type { DivisionProps } from "@/components/select/division-selector"
import {
  getAllAreas,
  getAllCities,
  getLocations,
} from "@/lib/functions/locations"
import { useQuery, useQueryClient } from "@tanstack/react-query"

export const useLocations = <TData>(division?: number, city?: number) => {
  return useQuery({
    queryKey: ["locations", division, city],
    queryFn: async () => getLocations<TData>(division, city),
  })
}

export const useCities = () => {
  return useQuery({
    queryKey: ["locations", "all-cities"],
    queryFn: getAllCities,
  })
}
export const useAreas = () => {
  return useQuery({
    queryKey: ["locations", "all-areas"],
    queryFn: getAllAreas,
  })
}
export const useDivision = (division_id: number | null) => {
  const queryClient = useQueryClient()

  const regions = queryClient.getQueryData([
    "locations",
    null,
    null,
  ]) as DivisionProps[]

  if (regions) {
    return regions.find((region) => region.division_id === division_id)
  }
}

export const useCity = (division_id: number | null, city_id: number | null) => {
  const queryClient = useQueryClient()

  const cities = queryClient.getQueryData([
    "locations",
    division_id,
    null,
  ]) as CityProps[]

  if (cities) {
    return cities.find((region) => region.city_id === city_id)
  }
}

export const useArea = (city_id: number | null, area_id: number | null) => {
  const queryClient = useQueryClient()

  const areas = queryClient.getQueryData([
    "locations",
    null,
    city_id,
  ]) as AreaProps[]

  if (areas) {
    return areas.find((region) => region.area_id === area_id)
  }
}
