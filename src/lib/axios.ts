import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios"
import { toast } from "sonner"
// import { logout } from "./functions/auth"
import { tokenManager } from "./session"

export const api = axios.create({
  baseURL: import.meta.env.VITE_SERVER,
  timeout: 120000,
  withCredentials: true,
})
export const authAPI = axios.create({
  baseURL: import.meta.env.VITE_SERVER,
  timeout: 120000,
  withCredentials: false,
})

interface RetryConfig extends InternalAxiosRequestConfig {
  _retry?: boolean
}

interface RefreshResponse {
  accessToken: string
  refreshToken: string
  expiresIn: number
}

let refreshPromise: Promise<string> | null = null

api.interceptors.request.use((config) => {
  const token = tokenManager.getAccessToken()

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

// Refresh access token.
async function refreshAccessToken(): Promise<string> {
  if (!refreshPromise) {
    refreshPromise = (async () => {
      const refreshToken = await tokenManager.getRefreshToken()

      if (!refreshToken) {
        throw new Error("No refresh token available")
      }

      const { data } = await authAPI.post<RefreshResponse>("user/refresh", {
        refreshToken,
      })

      // Save the rotated tokens.
      tokenManager.setAccessToken(data.accessToken)

      await tokenManager.setRefreshToken(data.refreshToken)

      return data.accessToken
    })().finally(() => {
      refreshPromise = null
    })
  }

  return refreshPromise
}

// Handle expired access tokens.
api.interceptors.response.use(
  (response) => response,

  async (error: AxiosError<{ message?: string }>) => {
    const originalRequest = error.config as RetryConfig | undefined
    const isAuthEndpoint =
      originalRequest?.url?.includes("user/login") ||
      originalRequest?.url?.includes("user/refresh")

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !isAuthEndpoint
    ) {
      // Never attempt another refresh for the same request.
      originalRequest._retry = true

      try {
        const newAccessToken = await refreshAccessToken()

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`

        return api(originalRequest)
      } catch {
        await tokenManager.clear()

        window.dispatchEvent(new Event("auth:session-expired"))

        return Promise.reject(error)
      }
    }

    let msg = error.message || "Something went wrong..."

    if (msg === "Network Error") {
      toast.error("Network Error", {
        description:
          "The host could not connect to the server. Please message the IT team",
        id: 1,
      })
    } else if (error.response?.data) {
      msg = error.response.data.message ?? msg

      // A 401 after the retry should not produce
      // another refresh attempt.
      if (error.response.status !== 401) {
        toast.error("System Error", {
          description: msg,
          id: 1,
        })
      }
    }

    return Promise.reject(new Error(msg))
  }
)
