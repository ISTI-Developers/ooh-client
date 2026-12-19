import { getCompanies, getCompany } from "@/lib/functions/companies"
import { useQuery } from "@tanstack/react-query"

export const useCompanies = () => {
  return useQuery({
    queryKey: ["companies"],
    queryFn: async () => getCompanies(),
  })
}

export const useCompany = (company_id?: string) => {
  return useQuery({
    queryKey: ["companies", company_id],
    queryFn: async () => getCompany(company_id!),
    enabled: !!company_id,
  })
}
