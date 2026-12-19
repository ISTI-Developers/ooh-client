import { api } from "../axios"
import type { Company } from "../types/company"

export async function getCompanies() {
  const response = await api.get<Company[]>(`/company`)
  return response.data
}

export async function getCompany(company_id: string) {
  const response = await api.get<Company>(`/company/${company_id}`)
  return response.data
}
