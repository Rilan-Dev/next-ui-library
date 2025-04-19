"use client";

import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import DashboardCards from "@/components/dashboard/dashboard-cards";
import DatabaseCharts from "@/components/dashboard/database-charts";
import { dashboardService } from "@/services/dashboard.service";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { Button } from "@/components/ui/button";
import {
  DashboardData,
  DatabaseInfo,
  DatabaseResponse,
} from "@/models/dashboard";
import { EnhancedThemeSwitcher } from "@/components/enhanced-theme-switcher";
import { FloatingThemeSwitcher } from "@/components/floating-theme-switcher";

export default function DashboardPage() {
  const [dashboardData, setDashboardData] = useState<DashboardData>();
  const [databaseData, setDatabaseData] = useState<DatabaseInfo[]>([]);
  const [displayedDatabases, setDisplayedDatabases] = useState<DatabaseInfo[]>(
    []
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Initial number of charts to display and batch size for "Load More"
  const initialChartsCount = 8;
  const chartBatchSize = 8;

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Fetch dashboard data
        const dashboardResponse = await dashboardService.getDataSource();
        setDashboardData(dashboardResponse);

        // Fetch database data
        const databaseResponse = await dashboardService.getDatabaseData();
        // const databases = databaseResponse.results || databaseResponse
        setDatabaseData(databaseResponse);

        // Set initially displayed databases
        setDisplayedDatabases(databaseResponse.slice(0, initialChartsCount));

        setIsLoading(false);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
        setError("Failed to load dashboard data. Please try again later.");
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const loadMoreCharts = () => {
    const currentCount = displayedDatabases.length;
    const nextBatch = databaseData.slice(
      currentCount,
      currentCount + chartBatchSize
    );
    setDisplayedDatabases([...displayedDatabases, ...nextBatch]);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <DashboardHeader toggleSidebar={toggleSidebar} />

      <div className="flex flex-1">
        <DashboardSidebar isOpen={isSidebarOpen} />

        <main className="flex-1 overflow-y-auto bg-muted/10 p-4 md:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8">
              <h1 className="text-center text-2xl font-bold tracking-tight md:text-3xl">
                Data Catalog Management Dashboard
              </h1>
              <p className="mt-2 text-center text-sm text-muted-foreground md:text-base">
                Real-time overview of your data catalog metrics and
                classification status
              </p>
            </div>

            {isLoading ? (
              <div className="flex h-[60vh] w-full items-center justify-center">
                <div className="flex flex-col items-center gap-2">
                  <Loader2 className="h-10 w-10 animate-spin text-primary" />
                  <p className="text-sm text-muted-foreground">
                    Loading dashboard data...
                  </p>
                </div>
              </div>
            ) : error ? (
              <Alert variant="destructive" className="mx-auto max-w-2xl">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
                <Button
                  variant="outline"
                  className="mt-2"
                  onClick={() => window.location.reload()}
                >
                  Retry
                </Button>
              </Alert>
            ) : (
              <>
                {/* Dashboard Cards */}
                {dashboardData && <DashboardCards data={dashboardData} />}

                {/* Database Charts */}
                {displayedDatabases.length > 0 && (
                  <DatabaseCharts
                    databases={displayedDatabases}
                    totalDatabases={databaseData.length}
                    displayedCount={displayedDatabases.length}
                    onLoadMore={loadMoreCharts}
                  />
                )}
              </>
            )}
          </div>
        </main>
      </div>
      <EnhancedThemeSwitcher />
      {/* Add the floating theme switcher */}
      <FloatingThemeSwitcher />
    </div>
  );
}
