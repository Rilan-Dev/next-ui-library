import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    // Get the email from query parameters
    const searchParams = request.nextUrl.searchParams
    const email = searchParams.get("email")

    if (!email) {
      return NextResponse.json({ message: "Email parameter is required" }, { status: 400 })
    }

    // In a real application, you would fetch the user profile from your database
    // This is a mock implementation
    const userProfile = {
      id: "1",
      email: email,
      firstName: "John",
      lastName: "Doe",
      rolecode: 2, // Manager role
      status: "active",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    return NextResponse.json(userProfile)
  } catch (error) {
    console.error("Profile fetch error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()

    // In a real application, you would update the user profile in your database
    // This is a mock implementation
    const updatedProfile = {
      ...body,
      updatedAt: new Date().toISOString(),
    }

    return NextResponse.json(updatedProfile)
  } catch (error) {
    console.error("Profile update error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
