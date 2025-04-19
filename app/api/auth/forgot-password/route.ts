import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email } = body

    // In a real application, you would send a password reset email
    // This is a mock implementation
    if (email) {
      // Simulate sending an email
      console.log(`Password reset email sent to: ${email}`)

      return NextResponse.json({
        message: "Password reset instructions have been sent to your email",
      })
    }

    // Missing email
    return NextResponse.json({ message: "Email is required" }, { status: 400 })
  } catch (error) {
    console.error("Forgot password error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
