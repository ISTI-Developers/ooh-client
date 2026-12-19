import { api } from "./axios"
import { type Upload } from "./types/uploads"

export async function getFile(upload_id: string) {
  const response = await api.get<Upload>(`uploads/${upload_id}`)
  return response.data
}
export async function getSiteFiles(site_id: number) {
  const response = await api.get<Upload[]>(`uploads/sites/${site_id}`)
  return response.data
}
export async function getSiteThumbnail(site_id: number) {
  const response = await api.get<Upload>(`uploads/sites/thumbnail/${site_id}`)
  return response.data
}