import z from "zod"

export const loginSchema = z.object({
  username: z.string(),
  password: z.string(),
  rememberMe: z.boolean(),
})

export type LoginSchema = z.infer<typeof loginSchema>

export const defaultLogin: LoginSchema = {
  username: "",
  password: "",
  rememberMe: false,
}
