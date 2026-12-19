import type { Site } from "../schema/site.schema"

export type Behavior = {
  category: string
  question: string
  key: string
  allowed_multiple: boolean
  parent: string | null
  type: "YN" | "MC"
}

export interface AudienceFilter {
  key: string
  choices: string[]
  matchAll: boolean
}

export interface SiteBehaviorRequest {
  dates: {
    from: string
    to: string
  }
  site_code: string
}

export interface PlanningRequest {
  dates: {
    from: string
    to: string
  }
  region?: string
  owner?: string
  filters: AudienceFilter[]
}

export type PlanningSiteResponse = Pick<
  Site,
  | "site_code"
  | "size"
  | "area"
  | "region"
  | "address"
  | "city"
  | "board_facing"
  | "site_id"
  | "id"
  | "ideal_view"
> & {
  fits_rate: number
  fits_profile: number
  avg_daily_impressions: number
  company: string
}

export interface PlanningResponse {
  city: string
  total_responses: number
  fits_no: number
  fits_rate: number
  sites: PlanningSiteResponse[]
}

export interface AreaData {
  area: string
  sites_count: number
  fits_profile: number
  fits_rate: number
  avg_monthly_impressions: number
}

export type BehaviorResponse = {
  choice: string
  count: number
}
export type SiteBehavior = Pick<Behavior, "category" | "question"> & {
  responses: BehaviorResponse[]
}
