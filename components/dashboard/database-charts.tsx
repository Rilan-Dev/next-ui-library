"use client";

import { useEffect, useRef, useState } from "react";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronDown, RefreshCw } from "lucide-react";
import { Chart, registerables } from "chart.js";
import { DatabaseInfo } from "@/models/dashboard";
import { motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";

// Register Chart.js components
if (typeof window !== "undefined") {
  Chart.register(...registerables);
}

interface DatabaseChartsProps {
  databases: DatabaseInfo[];
  totalDatabases: number;
  displayedCount: number;
  onLoadMore: () => void;
}

export default function DatabaseCharts({
  databases,
  totalDatabases,
  displayedCount,
  onLoadMore,
}: DatabaseChartsProps) {
  const chartRefs = useRef<{ [key: string]: Chart | null }>({});
  const chartInstances = useRef<Chart[]>([]);
  const [chartsLoaded, setChartsLoaded] = useState(false);

  useEffect(() => {
    // Destroy existing charts to prevent memory leaks
    chartInstances.current.forEach((chart) => chart.destroy());
    chartInstances.current = [];
    setChartsLoaded(false);

    // Create new charts with a slight delay to ensure DOM is ready
    const timer = setTimeout(() => {
      // createCharts();
      setChartsLoaded(true);
    }, 100);

    return () => clearTimeout(timer);
  }, [databases]);

  useEffect(() => {
    // Clean up existing charts
    Object.values(chartRefs.current).forEach((chart) => {
      if (chart) chart.destroy();
    });
    chartRefs.current = {};

    // Create new charts
    databases.forEach((db, index) => {
      const canvasId = `chart-${index}`;
      const canvas = document.getElementById(canvasId) as HTMLCanvasElement;
      if (!canvas) return;

      const classifiedObjects = db.classifiedobjects || 0;
      const notClassifiedObjects = db.notclassifiedobjects || 0;
      const total = classifiedObjects + notClassifiedObjects;

      if (total === 0) {
        // Create empty chart if no data
        chartRefs.current[canvasId] = new Chart(canvas, {
          type: "pie",
          data: {
            labels: ["No Data Available"],
            datasets: [
              {
                data: [1],
                backgroundColor: ["#e2e8f0"],
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false },
              tooltip: { enabled: false },
            },
          },
        });
      } else {
        // Create chart with data
        chartRefs.current[canvasId] = new Chart(canvas, {
          type: "pie",
          data: {
            labels: ["Classified Objects", "Not Classified Objects"],
            datasets: [
              {
                data: [classifiedObjects, notClassifiedObjects],
                backgroundColor: ["#034694", "#00BFFF"],
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false },
              tooltip: {
                callbacks: {
                  label: (context) => {
                    const value = context.raw as number;
                    const percentage = ((value / total) * 100).toFixed(1);
                    return `${context.label}: ${value} (${percentage}%)`;
                  },
                },
              },
            },
          },
        });
      }
    });

    // Cleanup function
    return () => {
      Object.values(chartRefs.current).forEach((chart) => {
        if (chart) chart.destroy();
      });
    };
  }, [databases]);

  if (databases.length === 0) {
    return (
      <Card className="p-6 text-center">
        <CardContent>
          <p className="text-muted-foreground">No database data available</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="mb-10">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold md:text-2xl">
          Database Classification Status
        </h2>
        <Button variant="outline" size="sm" className="gap-2">
          <RefreshCw className="h-4 w-4" /> Refresh
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        {databases.map((db, index) => {
          const classifiedObjects = db.classifiedobjects || 0;
          const notClassifiedObjects = db.notclassifiedobjects || 0;
          const total = classifiedObjects + notClassifiedObjects;

          const classifiedPercentage =
            total > 0 ? ((classifiedObjects / total) * 100).toFixed(2) : "0.00";
          const notClassifiedPercentage =
            total > 0
              ? ((notClassifiedObjects / total) * 100).toFixed(2)
              : "0.00";

          return (
            <Card key={index} className="overflow-hidden shadow-md">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-medium">
                  {db.instance} - {db.databasename}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="h-48 w-full">
                  <canvas id={`chart-${index}`}></canvas>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center">
                    <div className="mr-2 h-3 w-3 rounded-full bg-[#034694]"></div>
                    <div>
                      <p className="font-medium">Classified</p>
                      <p className="text-muted-foreground">
                        {classifiedPercentage}%
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="mr-2 h-3 w-3 rounded-full bg-[#00BFFF]"></div>
                    <div>
                      <p className="font-medium">Not Classified</p>
                      <p className="text-muted-foreground">
                        {notClassifiedPercentage}%
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {displayedCount < totalDatabases && (
        <div className="mt-8 flex justify-center">
          <Button onClick={onLoadMore} className="gap-2" size="lg">
            Load More <ChevronDown className="h-4 w-4" />
            <span className="ml-1 text-xs">
              ({displayedCount}/{totalDatabases})
            </span>
          </Button>
        </div>
      )}
    </div>
  );
}
