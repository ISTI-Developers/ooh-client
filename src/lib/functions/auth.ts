import { api, authAPI } from "../axios"
import type { LoginSchema } from "../schema/auth.schema"
import { tokenManager } from "../session"
import type { User } from "../types/user"

export async function login(data: LoginSchema) {
  const response = await authAPI.post<User>("user/login", data)

  if (response.status === 200) {
    tokenManager.setAccessToken(response.data.token)
    await tokenManager.setRefreshToken(response.data.refreshToken)
    return response.data
  }
  throw new Error("An error occured")
}

export async function logout() {
  try {
    const refreshToken = await tokenManager.getRefreshToken()

    if (refreshToken) {
      const response = await authAPI.post<User>("user/logout", {
        refreshToken,
      })
      if (response.status === 200) {
        return window.location.replace(`${import.meta.env.BASE_URL}login`)
      }
    }
  } catch (error) {
    console.error("Logout request failed:", error)
  } finally {
    await tokenManager.clear()

    window.dispatchEvent(new Event("auth:session-expired"))
  }
}

export async function getMe() {
  const response = await api.get<User>(`/user/me`)
  return response.data
}

let restorePromise: Promise<User | null> | null = null

export async function restoreSession(): Promise<User | null> {
  if (restorePromise) {
    return restorePromise
  }

  restorePromise = (async () => {
    try {
      const refreshToken = await tokenManager.getRefreshToken()

      if (!refreshToken) {
        return null
      }

      // Obtain a fresh access token.
      const response = await authAPI.post("user/refresh", {
        refreshToken,
      })

      tokenManager.setAccessToken(response.data.accessToken)

      await tokenManager.setRefreshToken(response.data.refreshToken)

      // Validate the authenticated user.
      const userResponse = await getMe()

      return userResponse
    } catch (e) {
      console.log(e);
      await tokenManager.clear()
      return null
    }
  })()

  try {
    return await restorePromise
  } finally {
    restorePromise = null
  }
}
