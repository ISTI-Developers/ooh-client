import type { AreaProps } from "@/components/select/area-selector"
import type { CityProps } from "@/components/select/city-selector"
import axios from "axios"

const url = import.meta.env.VITE_UNMG_SERVER

export async function getLocations<TData>(division?: number, city?: number) {
  const response = await axios.get<TData[]>(`${url}/locations`, {
    params: {
      division,
      city,
    },
  })

  if (response.data) {
    return response.data
  }

  throw new Error("Error requesting locations.")
}

export async function getAllCities() {
  const response = await axios.get<CityProps[]>(`${url}/cities`)

  if (response.data) {
    return response.data
  }

  throw new Error("Error requesting locations.")
}

export async function getAllAreas() {
  const response = await axios.get<AreaProps[]>(`${url}/all-areas`)

  if (response.data) {
    return response.data
  }

  throw new Error("Error requesting locations.")
}
