import { getSiteFiles, getSiteThumbnail } from "@/lib/uploads"
import { useQuery } from "@tanstack/react-query"

export const useSiteFiles = (site_id?: number) => {
  return useQuery({
    queryKey: ["uploads", "sites", site_id],
    queryFn: async () => getSiteFiles(site_id!),
    refetchInterval: 4.9 * 60 * 1000,
    staleTime: 5 * 60 * 1000,
    enabled: !!site_id,
  })
}

export const useSiteThumbnail = (site_id?: number) => {
  return useQuery({
    queryKey: ["uploads", "sites", "thumbnail", site_id],
    queryFn: () => getSiteThumbnail(site_id!),
    enabled: !!site_id && Number.isSafeInteger(site_id) && site_id > 0,
    refetchInterval: 4.9 * 60 * 1000,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    retry: false,
  })
}
