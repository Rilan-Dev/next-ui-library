"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft, Info } from "lucide-react"
import { Button } from "@/ui-components/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/ui-components/card"

export default function InfoPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-background p-6">
      <Button variant="outline" size="sm" className="mb-6" onClick={() => router.push("/MasterPage")}>
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Dashboard
      </Button>

      <Card className="max-w-4xl mx-auto">
        <CardHeader className="flex flex-row items-center gap-2">
          <Info className="h-6 w-6" />
          <CardTitle>Information</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-6">This is a placeholder for the information page.</p>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">About the Application</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  This application provides comprehensive data management tools including data catalog, quality
                  monitoring, reference data management, and governance capabilities.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Version Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-sm font-medium">Version</div>
                  <div>1.0.0</div>
                  <div className="text-sm font-medium">Last Updated</div>
                  <div>April 19, 2025</div>
                  <div className="text-sm font-medium">Build Number</div>
                  <div>2025.04.19.1</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p>For support, please contact our help desk at support@example.com or call +1-800-123-4567.</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Documentation</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Access comprehensive documentation and user guides to help you get the most out of the application.
                </p>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
