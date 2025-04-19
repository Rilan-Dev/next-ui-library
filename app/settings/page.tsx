"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft, SettingsIcon } from "lucide-react"
import { Button } from "@/ui-components/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/ui-components/card"

export default function SettingsPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-background p-6">
      <Button variant="outline" size="sm" className="mb-6" onClick={() => router.push("/MasterPage")}>
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Dashboard
      </Button>

      <Card className="max-w-4xl mx-auto">
        <CardHeader className="flex flex-row items-center gap-2">
          <SettingsIcon className="h-6 w-6" />
          <CardTitle>Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-6">This is a placeholder for the application settings page.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Application Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Configure general application settings</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Theme Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Customize the application appearance</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Notification Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Configure notification preferences</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Security Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Manage security and privacy settings</p>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
