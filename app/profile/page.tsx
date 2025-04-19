"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft, User, Mail, Calendar, MapPin } from "lucide-react"
import { Button } from "@/ui-components/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/ui-components/card"
import { useAuth } from "@/context/auth-context"

export default function ProfilePage() {
  const router = useRouter()
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-background p-6">
      <Button variant="outline" size="sm" className="mb-6" onClick={() => router.push("/MasterPage")}>
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Dashboard
      </Button>

      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle>My Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-6">
            <div className="md:w-1/3 flex flex-col items-center">
              <div className="w-32 h-32 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <User className="h-16 w-16 text-primary/40" />
              </div>
              <h2 className="text-xl font-semibold">{user?.username || "User"}</h2>
              <p className="text-sm text-muted-foreground mb-4">{user?.rolecode === 1 ? "Administrator" : "User"}</p>
              <Button className="w-full" size="sm">
                Edit Profile
              </Button>
            </div>

            <div className="md:w-2/3">
              <h3 className="text-lg font-medium mb-4">Profile Information</h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <User className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Username</p>
                    <p className="font-medium">{user?.username || "N/A"}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">{user?.email || "N/A"}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Join Date</p>
                    <p className="font-medium">April 2025</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-medium">New York, USA</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t">
                <h3 className="text-lg font-medium mb-4">Account Statistics</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <p className="text-sm text-muted-foreground">Projects</p>
                      <p className="text-2xl font-bold">12</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4">
                      <p className="text-sm text-muted-foreground">Tasks</p>
                      <p className="text-2xl font-bold">48</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4">
                      <p className="text-sm text-muted-foreground">Completed</p>
                      <p className="text-2xl font-bold">36</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
