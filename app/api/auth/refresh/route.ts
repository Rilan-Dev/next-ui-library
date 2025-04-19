import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { refresh } = body

    // In a real application, you would validate the refresh token
    // This is a mock implementation

    if (refresh && refresh.startsWith("mock-refresh-token-")) {
      // Generate a new access token
      const accessToken = "mock-access-token-" + Date.now()

      return NextResponse.json({
        access: accessToken,
        refresh: refresh, // Return the same refresh token
      })
    }

    // Invalid refresh token
    return NextResponse.json({ message: "Invalid refresh token" }, { status: 401 })
  } catch (error) {
    console.error("Refresh token error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
