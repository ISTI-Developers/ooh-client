import { getMe, login } from "@/lib/functions/auth"
import type { LoginSchema } from "@/lib/schema/auth.schema"
import { useMutation, useQuery } from "@tanstack/react-query"

export const useLoginUser = () => {
  return useMutation({
    mutationFn: async (data: LoginSchema) => login(data),
  })
}
export const useMe = () =>
  useQuery({
    queryKey: ["me"],
    queryFn: getMe,
    staleTime: 10 * 60 * 1000,
  })
export const useUserPermissions = () => {
  const { data: user, isLoading } = useMe()
  return { permissions: user?.permissions ?? [], isLoading }
}
