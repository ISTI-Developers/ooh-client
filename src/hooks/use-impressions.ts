import { getImpressionTrends } from "@/lib/functions/impressions"
import { useQuery } from "@tanstack/react-query"

export const useImpressions = (
  site_code: string,
  date_from?: string,
  date_to?: string,
  period: "daily" | "weekly" | "monthly" = "daily"
) => {
  return useQuery({
    queryKey: ["impressions", site_code, date_from, date_to, period],
    queryFn: async () =>
      getImpressionTrends(site_code, date_from, date_to, period),
  })
}
