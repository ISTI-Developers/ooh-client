export type User = {
  account_id: string
  first_name: string
  last_name: string
  username: string
  email_address: string
  phone: string
  company_id: string
  position: string
  role_id: string
  status: number
  admin: boolean
  client: boolean
  permissions: string[]
  expiresAt: string
  valid_until: Date
  token: string
  refreshToken: string
}
