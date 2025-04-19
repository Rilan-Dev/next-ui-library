"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/ui-components/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/ui-components/card"

export default function ReferenceDataPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-background p-6">
      <Button variant="outline" size="sm" className="mb-6" onClick={() => router.back()}>
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Dashboard
      </Button>

      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle>Reference Data Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <img
              src="/placeholder.svg?height=300&width=700&query=reference%20data%20management%20system"
              alt="Reference Data Management"
              className="w-full rounded-md"
            />
          </div>

          <p className="mb-4">
            The Reference Data Management project centralizes and standardizes the management of critical reference data
            assets across your organization.
          </p>

          <h3 className="text-lg font-medium mb-2">Key Features:</h3>
          <ul className="list-disc pl-5 space-y-1 mb-4">
            <li>Single source of truth for reference data</li>
            <li>Version control and history tracking</li>
            <li>Approval workflows and governance</li>
            <li>Cross-reference mapping</li>
            <li>API access for integration with other systems</li>
          </ul>

          <p>
            This is a placeholder page. The actual implementation would include the full Reference Data Management
            application.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
