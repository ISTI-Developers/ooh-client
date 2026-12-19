export type Type = {
  type_id: number
  name: string
  icon: string
  status: boolean
}
export type ResponseData = {
  success: boolean
  message: string
}

export type Landmark = {
  landmark_id: string
  name: string
  latitude: number
  longitude: number
  categories: string[]
}

export type LandmarkCategory = {
  category_id: string
  category: string
  landmark_count: number
}

export type LandmarkSite = {
  site_code: string
  site_id: number
  id: string
  landmark_count: number
}

export type Dates = {
  date_from?: Date
  date_to?: Date
}
