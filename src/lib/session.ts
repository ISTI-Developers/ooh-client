import Cookies from "js-cookie"
let accessToken: string | null = null

export const tokenManager = {
  getAccessToken() {
    return accessToken
  },

  setAccessToken(token: string) {
    accessToken = token
  },

  async setRefreshToken(token: string) {
    Cookies.set("refreshToken", token, {
      domain: import.meta.env.VITE_DOMAIN,
      path: "/",
      secure: true,
      sameSite: "Lax",
    })
  },

  async getRefreshToken() {
    return Cookies.get("refreshToken") ?? null
  },

  async clear() {
    accessToken = null
    Cookies.remove("refreshToken", {
      domain: import.meta.env.VITE_DOMAIN,
      path: "/",
      secure: true,
      sameSite: "Lax",
    })
  },
}
