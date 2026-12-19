import { getSite, getSites } from "@/lib/functions/sites"
import { useQuery } from "@tanstack/react-query"

export const useSites = () => {
  return useQuery({
    queryKey: ["sites"],
    queryFn: getSites,
  })
}

export const useSite = (site_id?: string) => {
  return useQuery({
    queryKey: ["sites", site_id],
    queryFn: async () => getSite(site_id!),
    enabled: !!site_id,
  })
}
