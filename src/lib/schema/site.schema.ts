import * as z from "zod"

export const siteSchema = z.object({
  site_id: z.number().int(),

  site_code: z.string(),
  area: z.string(),
  region: z.string(),

  latitude: z.coerce.number(),
  longitude: z.coerce.number(),

  board_facing: z.string().trim().min(1, "This field is required."),
  bound: z.string().trim().min(1, "This field is required."),

  created_at: z.iso.datetime(),
  updated_at: z.iso.datetime(),

  city: z.string(),
  size: z.string().trim().min(1, "This field is required."),

  srp: z.coerce.number(),

  ideal_view: z.url().min(1, "This field is required."),

  remarks: z.string().nullable(),
  address: z.string().trim().min(1, "This field is required."),
  type: z.number(),

  company_id: z.string().trim().min(1, "This field is required."),

  traffic_count: z.number().int().nonnegative(),
  vicinity_population: z.number().int().nonnegative(),

  id: z.uuid(),

  status: z.number().int(),
})
export const siteFormParsed = siteSchema
  .pick({
    site_code: true,
    region: true,
    city: true,
    area: true,
    latitude: true,
    longitude: true,
    address: true,
    board_facing: true,
    bound: true,
    company_id: true,
    ideal_view: true,
    size: true,
    srp: true,
    type: true,
    traffic_count: true,
    vicinity_population: true,
  })
  .extend({
    latitude: z.number(),
    longitude: z.number(),
    srp: z.number(),
  })
export const siteFormSchema = siteSchema
  .pick({
    site_code: true,
    region: true,
    city: true,
    area: true,
    latitude: true,
    longitude: true,
    address: true,
    board_facing: true,
    bound: true,
    company_id: true,
    ideal_view: true,
    size: true,
    srp: true,
    type: true,
    traffic_count: true,
    vicinity_population: true,
  })
  .extend({
    region: z.number().nullable(),
    city: z.number().nullable(),
    area: z.number().nullable(),
    latitude: z.number(),
    longitude: z.number(),
    srp: z.number(),
  })

export type Site = z.infer<typeof siteSchema>

export type SiteForm = z.infer<typeof siteFormSchema>
export type SiteValues = z.infer<typeof siteFormParsed>

export const defaultSite: SiteForm = {
  site_code: "",
  region: null,
  city: null,
  area: null,
  latitude: 14.587496500000007,
  longitude: 121.0633379,
  address: "",
  board_facing: "",
  bound: "",
  company_id: "",
  ideal_view: "",
  size: "",
  srp: 0,
  type: 1,
  traffic_count: 0,
  vicinity_population: 0,
}
