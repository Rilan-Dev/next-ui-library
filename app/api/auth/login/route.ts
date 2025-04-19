import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = body

    // In a real application, you would validate credentials against your backend
    // This is a mock implementation
    if (email === "user@example.com" && password === "password") {
      // Generate mock tokens
      const accessToken = "mock-access-token-" + Date.now()
      const refreshToken = "mock-refresh-token-" + Date.now()

      // Mock user data
      const user = {
        id: "1",
        email: email,
        firstName: "John",
        lastName: "Doe",
        rolecode: 2, // Manager role
      }

      return NextResponse.json({
        access: accessToken,
        refresh: refreshToken,
        user: user,
      })
    }

    // Invalid credentials
    return NextResponse.json({ message: "Invalid email or password" }, { status: 401 })
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
