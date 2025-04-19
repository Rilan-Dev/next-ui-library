import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// Define protected routes
const protectedRoutes = [
  "/dashboard",
  "/profile",
  "/settings",
  "/MasterPage",
  // Add other protected routes
]

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Check if the route is protected
  const isProtectedRoute = protectedRoutes.some((route) => pathname === route || pathname.startsWith(`${route}/`))

  // If it's not a protected route, allow access
  if (!isProtectedRoute) {
    return NextResponse.next()
  }

  // Check for authentication token in cookies or localStorage
  const token = request.cookies.get("access")?.value || request.cookies.get("Bearer Token")?.value

  // If no token is found, redirect to login
  if (!token) {
    // Create a URL for the login page
    const loginUrl = new URL("/", request.url)

    // You can add a redirect parameter to come back after login
    loginUrl.searchParams.set("redirectTo", pathname)

    return NextResponse.redirect(loginUrl)
  }

  // Allow access to protected route
  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     * - api routes
     */
    "/((?!_next/static|_next/image|favicon.ico|public|api).*)",
  ],
}
