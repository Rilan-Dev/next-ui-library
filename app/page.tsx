"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { Eye, EyeOff, User, Lock } from "lucide-react"

export default function LoginPage() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const { login, isAuthenticated } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()

  // Get the redirect path from URL if available
  const redirectTo = searchParams?.get("redirectTo") || "/MasterPage"

  // Check if user is already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      router.push(redirectTo)
    }
  }, [isAuthenticated, router, redirectTo])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!username || !password) {
      setErrorMessage("Username and password are required")
      return
    }

    setIsLoading(true)
    setErrorMessage("")

    try {
      await login(username, password)
      // After successful login, redirect to the redirectTo path
      router.push(redirectTo)
    } catch (error: any) {
      setErrorMessage(error.message || "Login failed")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
      <div className="w-full max-w-6xl flex rounded-xl shadow-xl overflow-hidden min-h-[600px]">
        {/* Login form content remains the same */}
        {/* Left side - Login form */}
        <div className="w-full md:w-1/2 p-8 flex flex-col justify-center bg-white">
          <div className="max-w-md mx-auto w-full py-8">
            <h1 className="text-3xl font-bold text-center mb-8 text-gray-900">Sign In</h1>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="relative">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Login*"
                  className="w-full pl-10 pr-3 py-3.5 rounded-md transition-all duration-300 bg-white border-gray-300 text-gray-900 focus:ring-blue-500 focus:outline-none focus:ring-2 focus:border-transparent"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="relative">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password*"
                  className="w-full pl-10 pr-10 py-3.5 rounded-md transition-all duration-300 bg-white border-gray-300 text-gray-900 focus:ring-blue-500 focus:outline-none focus:ring-2 focus:border-transparent"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-3 flex items-center"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                  )}
                </button>
              </div>

              {errorMessage && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 font-medium rounded-md transition-all duration-300 bg-gradient-to-r from-[#0288d1] to-[#01579b] hover:from-[#039be5] hover:to-[#0277bd] text-white shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <svg
                      className="animate-spin -ml-1 mr-3 h-5 w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Signing in...
                  </div>
                ) : (
                  "Sign In"
                )}
              </button>

              <div className="text-center">
                <a href="/auth/forgot-password" className="text-sm text-blue-500 hover:text-blue-700 hover:underline">
                  Forgot Password?
                </a>
              </div>
            </form>
          </div>
        </div>

        {/* Right side content remains the same */}
        <div className="hidden md:block w-1/2 text-white p-8 relative overflow-hidden bg-gradient-to-br from-[#0288d1] to-[#01579b]">
          {/* Feature panel content would go here */}
          <div className="absolute inset-0 p-8 transition-opacity duration-500 flex flex-col">
            <div className="mb-6 text-white">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 5H21V7H3V5ZM3 11H21V13H3V11ZM3 17H21V19H3V17Z" fill="currentColor" />
              </svg>
            </div>

            <h2 className="text-2xl font-bold mb-4">Data Catalog Management</h2>

            <p className="mb-8 opacity-90">
              Discover, understand, and manage your data assets through comprehensive metadata management.
            </p>

            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="mr-2 text-blue-200">•</span>
                <span>Multiple data source connections</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-blue-200">•</span>
                <span>Data profiling and analysis</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-blue-200">•</span>
                <span>Advanced validation rules</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 text-blue-200">•</span>
                <span>Role-based access control</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
