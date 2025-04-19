"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/ui-components/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/ui-components/card"

export default function DataCatalogPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-background p-6">
      <Button variant="outline" size="sm" className="mb-6" onClick={() => router.back()}>
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Dashboard
      </Button>

      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle>Data Catalog Project</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <img src="/data-catalog-dashboard-overview.png" alt="Data Catalog Dashboard" className="w-full rounded-md" />
          </div>

          <p className="mb-4">
            The Data Catalog project provides comprehensive metadata management for your data assets. It helps you
            discover, understand, and manage your data through an intuitive interface.
          </p>

          <h3 className="text-lg font-medium mb-2">Key Features:</h3>
          <ul className="list-disc pl-5 space-y-1 mb-4">
            <li>Automated data discovery and profiling</li>
            <li>Business glossary and data dictionary</li>
            <li>Data lineage visualization</li>
            <li>Advanced search and filtering</li>
            <li>Integration with popular data sources</li>
          </ul>

          <p>This is a placeholder page. The actual implementation would include the full Data Catalog application.</p>
        </CardContent>
      </Card>
    </div>
  )
}
