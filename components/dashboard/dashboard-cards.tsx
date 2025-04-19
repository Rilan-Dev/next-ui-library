"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Database, Server, Layers, CheckSquare } from "lucide-react"
import { motion } from "framer-motion"
import { DashboardData } from "@/models/dashboard"

interface DashboardCardsProps {
  data: DashboardData
}

export default function DashboardCards({ data }: DashboardCardsProps) {
  const cards = [
    {
      title: "Instances",
      value: data.instancecount,
      icon: Server,
      color: "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
      iconColor: "text-blue-500",
      borderColor: "border-blue-200 dark:border-blue-800",
    },
    {
      title: "Databases",
      value: data.databasecount,
      icon: Database,
      color: "bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300",
      iconColor: "text-purple-500",
      borderColor: "border-purple-200 dark:border-purple-800",
    },
    {
      title: "Objects",
      value: data.objectscount,
      icon: Layers,
      color: "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
      iconColor: "text-amber-500",
      borderColor: "border-amber-200 dark:border-amber-800",
    },
    {
      title: "Classified Objects",
      value: data.objectsclassifiedcount,
      icon: CheckSquare,
      color: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
      iconColor: "text-emerald-500",
      borderColor: "border-emerald-200 dark:border-emerald-800",
    },
  ]

  return (
    <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
        >
          <Card className={`overflow-hidden border ${card.borderColor} shadow-md transition-all hover:shadow-lg`}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{card.title}</p>
                  <h3 className="mt-2 text-3xl font-bold">{card.value.toLocaleString()}</h3>
                </div>
                <div className={`rounded-full p-3 ${card.color}`}>
                  <card.icon className={`h-6 w-6 ${card.iconColor}`} />
                </div>
              </div>
            </CardContent>
            <div className={`h-1 w-full ${card.color.split(" ")[0]}`}></div>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}
