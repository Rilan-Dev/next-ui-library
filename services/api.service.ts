import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse, type AxiosError } from "axios"
import { getSession } from "next-auth/react"

// Define API configuration
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api"

class ApiService {
  private api: AxiosInstance
  private isRefreshing = false
  private refreshSubscribers: Array<(token: string) => void> = []

  constructor() {
    this.api = axios.create({
      baseURL: API_URL,
      headers: {
        "Content-Type": "application/json",
      },
    })

    // Request interceptor
    this.api.interceptors.request.use(
      async (config) => {
        // For server-side requests, we can't access the browser's session storage
        if (typeof window !== "undefined") {
          const token = sessionStorage.getItem("access")

          if (token) {
            // Don't modify content-type for FormData
            if (config.data instanceof FormData) {
              config.headers = {
                ...config.headers,
                Authorization: `Bearer ${token}`,
              }
            } else {
              config.headers = {
                ...config.headers,
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
              }
            }
          }
        } else {
          // Server-side request handling
          const session = await getSession()
          if (session?.accessToken) {
            config.headers = {
              ...config.headers,
              Authorization: `Bearer ${session.accessToken}`,
            }
          }
        }

        return config
      },
      (error) => Promise.reject(error),
    )

    // Response interceptor
    this.api.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean }

        // Handle 401 Unauthorized errors (expired token)
        if (error.response?.status === 401 && !originalRequest._retry) {
          if (this.isRefreshing) {
            // If we're already refreshing, queue this request
            return new Promise((resolve) => {
              this.refreshSubscribers.push((token: string) => {
                if (originalRequest.headers) {
                  originalRequest.headers.Authorization = `Bearer ${token}`
                }
                resolve(this.api(originalRequest))
              })
            })
          }

          originalRequest._retry = true
          this.isRefreshing = true

          try {
            // Try to refresh the token
            const refreshToken = sessionStorage.getItem("refresh")
            if (!refreshToken) {
              throw new Error("No refresh token available")
            }

            const response = await this.api.post("/auth/refresh", {
              refresh: refreshToken,
            })

            const { access } = response.data
            sessionStorage.setItem("access", access)

            // Execute all the queued requests with the new token
            this.refreshSubscribers.forEach((callback) => callback(access))
            this.refreshSubscribers = []

            // Retry the original request
            if (originalRequest.headers) {
              originalRequest.headers.Authorization = `Bearer ${access}`
            }
            return this.api(originalRequest)
          } catch (refreshError) {
            // If refresh token is invalid, log the user out
            if (typeof window !== "undefined") {
              sessionStorage.removeItem("access")
              sessionStorage.removeItem("refresh")
              sessionStorage.removeItem("setresponse")

              // Use Next.js router to navigate to login
              window.location.href = "/auth/login"
            }
            return Promise.reject(refreshError)
          } finally {
            this.isRefreshing = false
          }
        }

        // Handle other errors
        return Promise.reject(error)
      },
    )
  }

  // Generic GET method
  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response: AxiosResponse<T> = await this.api.get(url, config)
      return response.data
    } catch (error) {
      return this.handleError(error)
    }
  }

  // Generic POST method
  async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response: AxiosResponse<T> = await this.api.post(url, data, config)
      return response.data
    } catch (error) {
      return this.handleError(error)
    }
  }

  // Generic PUT method
  async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response: AxiosResponse<T> = await this.api.put(url, data, config)
      return response.data
    } catch (error) {
      return this.handleError(error)
    }
  }

  // Generic DELETE method
  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response: AxiosResponse<T> = await this.api.delete(url, config)
      return response.data
    } catch (error) {
      return this.handleError(error)
    }
  }

  private handleError(error: any): never {
    console.error("API Service Error:", error)
    throw error
  }
}

// Export a singleton instance
export const apiService = new ApiService()
