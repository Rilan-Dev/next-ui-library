"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/ui-components/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/ui-components/card"

export default function DataQualityPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-background p-6">
      <Button variant="outline" size="sm" className="mb-6" onClick={() => router.back()}>
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Dashboard
      </Button>

      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle>Data Quality Project</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <img
              src="/placeholder.svg?height=300&width=700&query=data%20quality%20analytics%20dashboard"
              alt="Data Quality Dashboard"
              className="w-full rounded-md"
            />
          </div>

          <p className="mb-4">
            The Data Quality project helps you monitor, maintain, and improve your data quality through comprehensive
            profiling, validation, and standardization tools.
          </p>

          <h3 className="text-lg font-medium mb-2">Key Features:</h3>
          <ul className="list-disc pl-5 space-y-1 mb-4">
            <li>Data quality metrics and scoring</li>
            <li>Anomaly detection and alerting</li>
            <li>Data validation rules engine</li>
            <li>Historical quality trend analysis</li>
            <li>Automated data cleansing recommendations</li>
          </ul>

          <p>This is a placeholder page. The actual implementation would include the full Data Quality application.</p>
        </CardContent>
      </Card>
    </div>
  )
}
