import { api } from "../axios"
import type {
  PlanningResponse,
  Behavior,
  PlanningRequest,
  SiteBehaviorRequest,
  SiteBehavior,
} from "../types/behaviors"

export async function getOptions() {
  const response = await api.get<Behavior[]>("/behaviors/options")
  return response.data
}

export async function getSiteBehaviors(
  params: SiteBehaviorRequest,
  signal: AbortSignal
) {
  const response = await api.get<SiteBehavior[]>("/behaviors/site", {
    params,
    signal,
  })
  return response.data
}
export async function getPlanningResults(
  params: PlanningRequest,
  signal: AbortSignal
) {
  const response = await api.post<PlanningResponse[]>("/behaviors/", params, {
    signal,
  })
  return response.data
}

