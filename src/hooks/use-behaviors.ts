import {
  getOptions,
  getPlanningResults,
  getSiteBehaviors,
} from "@/lib/functions/behaviors"
import type {
  PlanningRequest,
  SiteBehaviorRequest,
} from "@/lib/types/behaviors"
import { keepPreviousData, useQuery } from "@tanstack/react-query"

export const useBehaviorOptions = () => {
  return useQuery({
    queryKey: ["behaviors", "options"],
    queryFn: getOptions,
    select: (data) => {
      return data.sort((a, b) => a.category.localeCompare(b.category))
    },
  })
}

export const useSiteBehaviors = (
  params: SiteBehaviorRequest,
  enabled = true
) => {
  return useQuery({
    queryKey: ["behaviors", "sites", params],
    enabled,
    queryFn: async ({ signal }) => getSiteBehaviors(params, signal),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 60 * 5,
  })
}

export const usePlanningBehavior = (params: PlanningRequest) => {
  return useQuery({
    queryKey: ["behaviors", "planning", params],
    queryFn: async ({ signal }) => getPlanningResults(params, signal),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 60 * 5,
  })
}
